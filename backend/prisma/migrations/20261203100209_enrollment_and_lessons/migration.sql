-- AlterEnum
ALTER TYPE "EnrollmentStatus" ADD VALUE 'CANCELLED';

-- CreateIndex
CREATE INDEX "Enrollment_courseId_idx" ON "Enrollment"("courseId");

-- CreateIndex
CREATE INDEX "LessonProgress_lessonId_idx" ON "LessonProgress"("lessonId");
