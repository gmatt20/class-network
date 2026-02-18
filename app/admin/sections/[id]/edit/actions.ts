'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { updateSection, deleteSection } from '@/lib/db/section-queries';
import { requireAdminOrInstructor } from '@/lib/auth-helpers';

export async function updateSectionAction(id: string, formData: FormData) {
  try {
    await requireAdminOrInstructor();
    
    const name = formData.get('name') as string;
    const code = formData.get('code') as string;
    const instructor = formData.get('instructor') as string;
    const ta = formData.get('ta') as string;
    const description = formData.get('description') as string;
    const active = formData.get('active') === 'on';

    if (!name || !code || !instructor) {
      throw new Error('Name, code, and instructor are required');
    }

    await updateSection(id, {
      name,
      code: code.toLowerCase().trim().replace(/\s+/g, '-'),
      instructor,
      ta: ta || undefined,
      description: description || undefined,
      active,
    });

    revalidatePath('/admin');
    revalidatePath('/sections');
  } catch (error) {
    console.error('Failed to update section:', error);
    throw error;
  }
  
  redirect('/admin');
}

export async function deleteSectionAction(id: string) {
  try {
    await requireAdminOrInstructor();
    
    await deleteSection(id);
    
    revalidatePath('/admin');
    revalidatePath('/sections');
  } catch (error) {
    console.error('Failed to delete section:', error);
    throw error;
  }
  
  redirect('/admin');
}
