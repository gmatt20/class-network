'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createSection } from '@/lib/db/section-queries';
import { requireAdminOrInstructor } from '@/lib/auth-helpers';
import { randomUUID } from 'crypto';

export async function createSectionAction(formData: FormData) {
  try {
    // Require admin or instructor
    const user = await requireAdminOrInstructor();
    
    const name = formData.get('name') as string;
    const code = formData.get('code') as string; // Now comes from frontend UUID
    const instructor = formData.get('instructor') as string;
    const ta = formData.get('ta') as string;
    const description = formData.get('description') as string;
    const active = formData.get('active') === 'on';

    // Validate required fields
    if (!name || !code || !instructor) {
      throw new Error('Name, code, and instructor are required');
    }

    // Generate UUID for database ID (separate from code)
    const id = randomUUID();

    await createSection({
      id,
      name,
      code: code.trim(), // Use the frontend-generated UUID as-is
      instructor,
      ta: ta || undefined,
      description: description || undefined,
      active,
      createdBy: user.id,
    });

    revalidatePath('/admin');
    revalidatePath('/sections');
  } catch (error) {
    console.error('Failed to create section:', error);
    throw error;
  }
  
  redirect('/admin');
}
