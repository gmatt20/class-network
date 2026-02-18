'use client';

import { Users } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { ProfileCard } from './profile-card';
import type { Profile } from '@/lib/types';

interface DirectoryViewProps {
  profiles: Profile[];
}

export function DirectoryView({ profiles }: DirectoryViewProps) {
  // Split profiles into staff and students
  const staff = profiles.filter((p) => p.role !== 'student');
  const students = profiles.filter((p) => p.role === 'student');

  // Group students by section
  const sections = students.reduce((acc, student) => {
    if (!acc[student.section_id]) {
      acc[student.section_id] = [];
    }
    acc[student.section_id].push(student);
    return acc;
  }, {} as Record<string, Profile[]>);

  return (
    <div className="space-y-8">
      {/* Staff Section - Pinned at Top */}
      {staff.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Users className="h-6 w-6 text-primary" />
            Course Staff
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {staff.map((profile) => (
              <ProfileCard key={profile.id} profile={profile} isStaff />
            ))}
          </div>
        </section>
      )}

      {/* Students Section - Grouped by Section */}
      {Object.keys(sections).length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-4">Students</h2>
          <Accordion type="multiple" className="space-y-2">
            {Object.entries(sections)
              .sort(([a], [b]) => a.localeCompare(b))
              .map(([sectionId, sectionStudents]) => (
                <AccordionItem key={sectionId} value={sectionId}>
                  <AccordionTrigger className="hover:no-underline">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">Section {sectionId}</span>
                      <span className="text-sm text-muted-foreground">
                        ({sectionStudents.length} {sectionStudents.length === 1 ? 'student' : 'students'})
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 pt-4">
                      {sectionStudents.map((profile) => (
                        <ProfileCard key={profile.id} profile={profile} />
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
          </Accordion>
        </section>
      )}

      {profiles.length === 0 && (
        <div className="text-center py-12">
          <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No profiles yet. Be the first to join!</p>
        </div>
      )}
    </div>
  );
}
