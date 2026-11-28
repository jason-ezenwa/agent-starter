import { PROFILE_FIELDS } from '@agent-app/contracts'
import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { ApiError } from '@/lib/api/api-fetch'
import { createProfile } from '@/lib/profile/profile-api'
import { emptyProfileForm, parseProfileForm } from '@/lib/profile/profile-form'
import { HTTP_CONFLICT } from '@/lib/profile/profile.constants'
import type { ProfileFormValues } from '@/lib/profile/profile.types'
import type { OnboardingFormProps } from '../onboarding.types'
import { ProfileFields } from './profile-fields'

// The form is built from PROFILE_FIELDS, the same list the server checks answers against.
export function OnboardingForm({ onSaved, onAlreadyOnboarded }: OnboardingFormProps) {
  const [formError, setFormError] = useState<string | null>(null)
  const form = useForm<ProfileFormValues>({ defaultValues: emptyProfileForm(PROFILE_FIELDS) })

  async function onSubmit(values: ProfileFormValues) {
    setFormError(null)
    const parsed = parseProfileForm(PROFILE_FIELDS, values)

    if (!parsed.ok) {
      for (const [key, message] of Object.entries(parsed.errors)) form.setError(key, { message })
      return
    }

    try {
      onSaved(await createProfile({ answers: parsed.answers }))
    } catch (error) {
      if (error instanceof ApiError && error.status === HTTP_CONFLICT) {
        onAlreadyOnboarded()
        return
      }

      setFormError('We could not save your profile. Try again.')
    }
  }

  return (
    <FormProvider {...form}>
      <form
        noValidate
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex w-full flex-col sm:block sm:max-w-220 sm:overflow-hidden sm:rounded-lg sm:border sm:border-border sm:bg-panel sm:shadow-panel"
      >
        <div className="px-5 pt-3 sm:px-10 sm:pt-8 sm:pb-2">
          <h1 className="text-title">Set up your profile</h1>
        </div>
        <div className="px-5 sm:px-10 sm:py-2">
          {formError ? (
            <Alert variant="destructive" className="mt-4">
              <AlertDescription>{formError}</AlertDescription>
            </Alert>
          ) : null}
          <ProfileFields fields={PROFILE_FIELDS} />
        </div>
        <div className="mt-auto flex justify-end border-t border-border-soft px-4 pt-3 pb-5 sm:px-10 sm:py-4">
          <Button type="submit" variant="primary" size="lg" loading={form.formState.isSubmitting} className="w-full sm:w-auto">
            Save and continue
          </Button>
        </div>
      </form>
    </FormProvider>
  )
}
