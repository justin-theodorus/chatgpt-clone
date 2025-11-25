'use client'

import { ReactNode } from 'react'
import { ConvexReactClient, AuthLoading, Authenticated, Unauthenticated } from 'convex/react'
import { ConvexProviderWithClerk } from 'convex/react-clerk'
import { useAuth, ClerkProvider } from '@clerk/nextjs'

if (!process.env.NEXT_PUBLIC_CONVEX_URL) {
  throw new Error('Missing NEXT_PUBLIC_CONVEX_URL in your .env file')
}

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL)

export default function ConvexClientProvider({ children }: { children: ReactNode }) {
  return (
    <ClerkProvider afterSignUpUrl="/sign-up">
      <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
        { /*<AuthLoading>
            <Loading />
        </AuthLoading> */}
        <Authenticated>
            {children}
        </Authenticated>
        <Unauthenticated>
            {children}
        </Unauthenticated>
      </ConvexProviderWithClerk>
    </ClerkProvider>
  )
}