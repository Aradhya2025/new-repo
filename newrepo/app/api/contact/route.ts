import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, propertyType, message } = body;

    // Validate input
    if (!name || !email || !phone || !propertyType) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Construct email content
    const emailContent = `
NEW LEAD FROM EDISTONE REAL ESTATES WEBSITE

Customer Details:
================
Name: ${name}
Email: ${email}
Phone: ${phone}
Interested Property Type: ${propertyType}

Message:
========
${message || 'No additional message provided'}

---
This lead was generated from the Edistone Real Estates website contact form.
Website: edistonerealestates.com
Date: ${new Date().toLocaleString()}
    `.trim();

    // For demonstration purposes, we'll log the submission
    // In production, you would integrate with an email service like SendGrid, AWS SES, or Nodemailer
    console.log('New Lead Submission:', {
      name,
      email,
      phone,
      propertyType,
      message,
      timestamp: new Date().toISOString(),
    });

    // TODO: Integrate with email service to send to ops@rigteq.com
    // Example with fetch to external email service:
    /*
    const emailResponse = await fetch('https://your-email-service.com/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: 'ops@rigteq.com',
        subject: `New Property Inquiry - ${propertyType}`,
        html: emailContent.replace(/\n/g, '<br>'),
        from: 'noreply@edistonerealestates.com',
        replyTo: email,
      }),
    });
    */

    return NextResponse.json(
      { 
        success: true, 
        message: 'Lead submitted successfully. Our team will contact you soon!',
        leadId: `LEAD-${Date.now()}`
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
