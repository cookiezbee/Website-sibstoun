import { useMemo, useState } from 'react'
import type React from 'react'
import { Link } from '@tanstack/react-router'
import { useMutation } from '@tanstack/react-query'
import { useForm, Controller } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { IMaskMixin } from 'react-imask'

import { Input } from '../ui/Input'
import type { InputProps } from '../ui/Input'
import { Checkbox } from '../ui/Checkbox'
import { Button } from '../ui/Button'
import { Modal } from '../ui/Modal'

import heroImageUrl from '../../images/Hero.png'
import { submitWebsiteLead } from '../../lib/api'
import { getWebsiteCompanyUuid } from '../../lib/websiteConfig'
import { cn } from '../../lib/utils'

type MaskedInputProps = InputProps &
  Record<string, unknown> & {
    inputRef?: React.Ref<HTMLInputElement>
  }

const MaskedInput = IMaskMixin(({ inputRef, ...props }: MaskedInputProps) => (
  <Input {...props} ref={inputRef} />
))

const contactSchema = z.object({
  name: z.string().superRefine((val, ctx) => {
    if (/\d/.test(val)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Имя не должно содержать цифры',
      })
      return
    }
    if (val.trim().length < 2) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Введите полностью имя',
      })
    }
  }),
  phone: z.string().superRefine((val, ctx) => {
    const raw = val.replace(/\D/g, '')
    if (raw.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Введите номер телефона',
      })
      return
    }
    if (raw.length < 11) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Введите полностью номер телефона',
      })
      return
    }
    if (!/^7\d{10}$/.test(raw)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Введите корректный номер телефона',
      })
    }
  }),
  description: z
    .string()
    .max(4000, 'Не более 4000 символов'),
  consent: z.boolean().refine((v) => v === true, {
    message: 'Необходимо согласие',
  }),
})

type ContactFormValues = z.infer<typeof contactSchema>

export function ContactSection() {
  const defaultValues = useMemo<ContactFormValues>(
    () => ({
      name: '',
      phone: '',
      description: '',
      consent: false,
    }),
    [],
  )

  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false)
  const [nameFocused, setNameFocused] = useState(false)
  const [phoneFocused, setPhoneFocused] = useState(false)

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isValid, touchedFields },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: 'onChange',
    defaultValues,
  })

  const mutation = useMutation({
    mutationFn: (values: ContactFormValues) =>
      submitWebsiteLead({
        companyUuid: getWebsiteCompanyUuid(),
        contactName: values.name,
        phone: values.phone,
        notes: values.description.trim() || undefined,
        sourcePage:
          typeof window !== 'undefined' ? window.location.pathname : '/contacts',
      }),
    onSuccess: () => {
      reset()
      setIsSuccessModalOpen(true)
    },
  })

  const { onBlur: nameOnBlur, ...nameField } = register('name')

  const nameShowError = Boolean(
    touchedFields.name && !nameFocused && errors.name,
  )
  const nameShowHint = Boolean(nameFocused && errors.name && !nameShowError)

  const phoneShowError = Boolean(
    touchedFields.phone && !phoneFocused && errors.phone,
  )
  const phoneShowHint = Boolean(phoneFocused && errors.phone && !phoneShowError)

  const onSubmit = (values: ContactFormValues) => {
    mutation.mutate(values)
  }

  return (
    <section className="w-full bg-bg-section">
      <div className="flex w-full flex-col lg:grid lg:grid-cols-2">
        <div className="order-1 flex flex-col items-center justify-center px-xxl py-xxl lg:order-none lg:items-stretch lg:px-xxl lg:py-xxl lg:pl-xxl lg:pr-xl">
          <div className="mx-auto w-full max-w-md text-center lg:mx-0 lg:max-w-none lg:text-left">
            <h2 className="text-h2 font-bold text-text-main mb-m">
              Свяжитесь с нами
            </h2>
            <p className="mx-auto mb-xl max-w-md text-body text-text-muted lg:mx-0">
              Наши эксперты готовы проконсультировать вас по выбору материалов и
              расчету проекта.
            </p>
          </div>

          <form
            className="mx-auto flex w-full max-w-md flex-col gap-m text-left lg:mx-0"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            <Input
              label="ВАШЕ ИМЯ"
              placeholder="Иван"
              error={nameShowError ? errors.name?.message : undefined}
              hint={nameShowHint ? errors.name?.message : undefined}
              {...nameField}
              onFocus={() => setNameFocused(true)}
              onBlur={(e) => {
                nameOnBlur?.(e)
                setNameFocused(false)
              }}
            />

            <Controller
              name="phone"
              control={control}
              render={({ field: { onChange, onBlur, value } }) => (
                <MaskedInput
                  mask="+7 (000) 000-00-00"
                  value={value}
                  unmask={false}
                  onAccept={(val: string) => onChange(val)}
                  label="НОМЕР ТЕЛЕФОНА"
                  placeholder="+7 (___) ___-__-__"
                  inputMode="tel"
                  error={phoneShowError ? errors.phone?.message : undefined}
                  hint={phoneShowHint ? errors.phone?.message : undefined}
                  onFocus={() => setPhoneFocused(true)}
                  onBlur={() => {
                    onBlur()
                    setPhoneFocused(false)
                  }}
                />
              )}
            />

            <div className="flex min-w-0 w-full flex-col">
              <label
                htmlFor="contact-description"
                className={cn(
                  'mb-s text-caption font-semibold uppercase',
                  errors.description ? 'text-error' : 'text-text-muted',
                )}
              >
                СООБЩЕНИЕ (НЕОБЯЗАТЕЛЬНО)
              </label>
              <textarea
                id="contact-description"
                rows={4}
                placeholder="Расскажите о проекте или задайте вопрос"
                className={cn(
                  'w-full min-w-0 resize-y rounded-sm border border-border-main bg-transparent px-m py-sm text-body text-text-main outline-none transition-[color,background-color,border-color,opacity]',
                  'min-[400px]:py-[12px]',
                  'placeholder:text-text-disabled',
                  'focus:border-border-focus',
                  errors.description && 'border-error focus:border-error',
                )}
                {...register('description')}
              />
              {errors.description ? (
                <span className="mt-xs text-caption text-error">
                  {errors.description.message}
                </span>
              ) : null}
            </div>

            <Checkbox
              label={
                <span>
                  Я даю согласие на обработку персональных данных в соответствии с{' '}
                  <Link
                    to="/privacy"
                    className="text-primary hover:text-primary-hover underline decoration-[1px] underline-offset-4"
                  >
                    политикой конфиденциальности
                  </Link>
                </span>
              }
              error={errors.consent?.message}
              {...register('consent')}
            />

            <Button
              type="submit"
              variant="primary"
              className="w-full mt-s"
              disabled={!isValid || mutation.isPending}
            >
              {mutation.isPending ? 'ОТПРАВКА...' : 'ОТПРАВИТЬ'}
            </Button>

            {mutation.isError ? (
              <p className="text-caption text-error mt-s">
                Произошла ошибка при отправке. Попробуйте позже.
              </p>
            ) : null}
          </form>
        </div>

        <div className="relative order-2 h-[400px] w-full overflow-hidden lg:order-none lg:h-auto">
          <img
            src={heroImageUrl}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>

      <Modal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
      >
        <h3 className="text-h3 font-semibold text-primary mb-s">
          Спасибо за заявку!
        </h3>
        <p className="text-body text-text-muted">
          Ваши данные успешно отправлены. Наши эксперты свяжутся с вами в ближайшее
          время.
        </p>
      </Modal>
    </section>
  )
}
