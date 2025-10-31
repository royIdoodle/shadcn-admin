import React from 'react';
import { VerificationCodeInput } from './verification-code-input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface HelpCenterContentProps {
  // Add any necessary props here
}

export const HelpCenterContent: React.FC<HelpCenterContentProps> = () => {
  const handleVerificationComplete = (code: string) => {
    console.log('Verification code entered:', code);
    // Add your verification logic here
  };

  return (
    <div className='h-svh p-4 md:p-6'>
      <div className='mx-auto max-w-4xl'>
        <div className='mb-8 text-center'>
          <h1 className='text-3xl md:text-4xl font-bold mb-3'>Help Center</h1>
          <p className='text-muted-foreground'>
            Welcome to our help center. Please enter the verification code sent to your email to access support.
          </p>
        </div>

        <Card className='shadow-lg'>
          <CardHeader className='border-b'>
            <CardTitle className='text-xl'>Verify Your Identity</CardTitle>
          </CardHeader>
          <CardContent className='pt-6'>
            <div className='space-y-6'>
              <div>
                <p className='text-sm text-muted-foreground mb-4'>
                  We've sent a 6-digit verification code to your registered email address. Please enter it below.
                </p>
                
                <div className='flex justify-center mb-4'>
                  <VerificationCodeInput 
                    onComplete={handleVerificationComplete}
                    length={6}
                  />
                </div>

                <div className='text-center'>
                  <p className='text-sm text-muted-foreground'>
                    Didn't receive the code? <Button variant='link' className='p-0 h-auto'>Resend Code</Button>
                  </p>
                </div>
              </div>

              <div className='pt-4 border-t'>
                <Button className='w-full' size='lg'>
                  Continue
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className='mt-8 text-center text-sm text-muted-foreground'>
          <p>For immediate assistance, please contact our support team at support@example.com</p>
        </div>
      </div>
    </div>
  );
};