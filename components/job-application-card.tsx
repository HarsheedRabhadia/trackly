"use client";

import { JobApplication, Column } from "@/lib/models/models.types";
import { Card, CardContent } from "./ui/card";
import {
  Edit2,
  ExternalLink,
  MoreVertical,
  Plus,
  Trash2,
  Eye,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import {
  deleteJobApplication,
  updateJobApplication,
} from "@/lib/actions/job-applications";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import React, { useState } from "react";
interface JobApplicationCardProps {
  job: JobApplication;
  columns: Column[];
  dragHandleProps?: React.HTMLAttributes<HTMLElement>;
}

export default function JobApplicationCard({
  job,
  columns,
  dragHandleProps,
}: JobApplicationCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isViewing, setIsViewing] = useState(false);
  const [formData, setFormData] = useState({
    company: job.company,
    position: job.position,
    location: job.location || "",
    notes: job.notes || "",
    salary: job.salary || "",
    jobUrl: job.jobUrl || "",
    columnId: job.columnId || "",
    tags: job.tags?.join(", ") || "",
    description: job.description || "",
  });

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    try {
      const result = await updateJobApplication(job._id, {
        ...formData,
        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag.length > 0),
      });

      if (!result.error) {
        setIsEditing(false);
      }
    } catch (err) {
      console.error("Failed to move job application: ", err);
    }
  }

  async function handleDelete() {
    try {
      const result = await deleteJobApplication(job._id);

      if (result.error) {
        console.error("Failed to delete job application:", result.error);
      }
    } catch (err) {
      console.error("Failed to move job application: ", err);
    }
  }

  async function handleMove(newColumnId: string) {
    try {
      const result = await updateJobApplication(job._id, {
        columnId: newColumnId,
      });
    } catch (err) {
      console.error("Failed to move job application: ", err);
    }
  }
  return (
    <>
      <Card
        className="cursor-pointer transition-all hover:shadow-lg bg-gradient-to-br from-white/40 to-white/20 dark:from-white/5 dark:to-white/3 backdrop-blur-md border border-white/10 dark:border-white/5 group shadow-sm rounded-xl"
        {...dragHandleProps}
      >
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm mb-1">{job.position}</h3>
              <p className="text-xs text-muted-foreground mb-2">
                {job.company}
              </p>
              {job.description && (
                <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                  {job.description}
                </p>
              )}
              {job.tags && job.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-2">
                  {job.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-0.5 text-xs rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              {job.jobUrl && (
                <a
                  href={job.jobUrl}
                  target="_blank"
                  className="inline-flex items-center gap-1 text-xs text-primary hover:underline mt-1"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
            <div className="flex items-start gap-1">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-6 w-6">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="bg-gradient-to-br from-white/95 via-white/90 to-white/85 dark:from-zinc-900/95 dark:via-zinc-900/90 dark:to-zinc-900/85 backdrop-blur-xl border border-white/20 dark:border-white/10 shadow-xl rounded-xl"
                >
                  <DropdownMenuItem onClick={() => setIsViewing(true)}>
                    <Eye className="mr-2 h-4 w-4" />
                    View Details
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setIsEditing(true)}>
                    <Edit2 className="mr-2 h-4 w-4" />
                    Edit
                  </DropdownMenuItem>
                  {columns.length > 1 && (
                    <>
                      {columns
                        .filter((c) => c._id !== job.columnId)
                        .map((column, key) => (
                          <DropdownMenuItem
                            key={key}
                            onClick={() => handleMove(column._id)}
                          >
                            Move to {column.name}
                          </DropdownMenuItem>
                        ))}
                    </>
                  )}
                  <DropdownMenuItem
                    className="text-destructive"
                    onClick={() => handleDelete()}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </CardContent>
      </Card>
      <Dialog open={isEditing} onOpenChange={setIsEditing}>
        <DialogContent className="max-w-2xl bg-gradient-to-br from-white/90 via-white/80 to-white/70 dark:from-zinc-950/90 dark:via-zinc-950/80 dark:to-zinc-950/70 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-2xl rounded-2xl">
          <DialogHeader className="border-b border-white/10 pb-4">
            <DialogTitle className="text-2xl font-bold">
              Edit Job Application
            </DialogTitle>
            <DialogDescription className="text-base">
              Update job application details
            </DialogDescription>
          </DialogHeader>
          <form className="space-y-6" onSubmit={handleUpdate}>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="company" className="font-medium">
                    Company *
                  </Label>
                  <Input
                    id="company"
                    required
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    className="bg-white/50 dark:bg-white/5 border-white/20 dark:border-white/10 backdrop-blur-sm focus:border-primary/50 focus:ring-primary/20 rounded-lg"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="position" className="font-medium">
                    Position *
                  </Label>
                  <Input
                    id="position"
                    required
                    value={formData.position}
                    onChange={(e) =>
                      setFormData({ ...formData, position: e.target.value })
                    }
                    className="bg-white/50 dark:bg-white/5 border-white/20 dark:border-white/10 backdrop-blur-sm focus:border-primary/50 focus:ring-primary/20 rounded-lg"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location" className="font-medium">
                    Location
                  </Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                    className="bg-white/50 dark:bg-white/5 border-white/20 dark:border-white/10 backdrop-blur-sm focus:border-primary/50 focus:ring-primary/20 rounded-lg"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="salary" className="font-medium">
                    Salary
                  </Label>
                  <Input
                    id="salary"
                    placeholder="e.g., $100k - $150k"
                    value={formData.salary}
                    onChange={(e) =>
                      setFormData({ ...formData, salary: e.target.value })
                    }
                    className="bg-white/50 dark:bg-white/5 border-white/20 dark:border-white/10 backdrop-blur-sm focus:border-primary/50 focus:ring-primary/20 rounded-lg"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="jobUrl" className="font-medium">
                  Job URL
                </Label>
                <Input
                  id="jobUrl"
                  type="url"
                  placeholder="https://..."
                  value={formData.jobUrl}
                  onChange={(e) =>
                    setFormData({ ...formData, jobUrl: e.target.value })
                  }
                  className="bg-white/50 dark:bg-white/5 border-white/20 dark:border-white/10 backdrop-blur-sm focus:border-primary/50 focus:ring-primary/20 rounded-lg"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tags" className="font-medium">
                  Tags (comma-separated)
                </Label>
                <Input
                  id="tags"
                  placeholder="React, Tailwind, High Pay"
                  value={formData.tags}
                  onChange={(e) =>
                    setFormData({ ...formData, tags: e.target.value })
                  }
                  className="bg-white/50 dark:bg-white/5 border-white/20 dark:border-white/10 backdrop-blur-sm focus:border-primary/50 focus:ring-primary/20 rounded-lg"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description" className="font-medium">
                  Description
                </Label>
                <Textarea
                  id="description"
                  rows={3}
                  placeholder="Brief description of the role..."
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="bg-white/50 dark:bg-white/5 border-white/20 dark:border-white/10 backdrop-blur-sm focus:border-primary/50 focus:ring-primary/20 rounded-lg resize-none"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes" className="font-medium">
                  Notes
                </Label>
                <Textarea
                  id="notes"
                  rows={4}
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                  className="bg-white/50 dark:bg-white/5 border-white/20 dark:border-white/10 backdrop-blur-sm focus:border-primary/50 focus:ring-primary/20 rounded-lg resize-none"
                />
              </div>
            </div>

            <DialogFooter className="border-t border-white/10 pt-4 gap-3 sm:gap-0">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsEditing(false)}
                className="border-white/20 dark:border-white/10 hover:bg-white/5 rounded-lg"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-gradient-to-r from-primary to-primary/90 hover:shadow-lg hover:shadow-primary/20 font-medium rounded-lg"
              >
                Save Changes
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <Dialog open={isViewing} onOpenChange={setIsViewing}>
        <DialogContent className="max-w-2xl bg-gradient-to-br from-white/90 via-white/80 to-white/70 dark:from-zinc-950/90 dark:via-zinc-950/80 dark:to-zinc-950/70 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-2xl rounded-2xl">
          <DialogHeader className="border-b border-white/10 pb-4">
            <DialogTitle className="text-2xl font-bold">
              Job Details
            </DialogTitle>
            <DialogDescription className="text-base">
              Complete information about this job application
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            {/* Company & Position */}
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-muted-foreground uppercase">
                  Company
                </Label>
                <p className="text-base font-medium">{job.company}</p>
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-muted-foreground uppercase">
                  Position
                </Label>
                <p className="text-base font-medium">{job.position}</p>
              </div>
            </div>

            {/* Location & Salary */}
            {(job.location || job.salary) && (
              <div className="grid grid-cols-2 gap-6">
                {job.location && (
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-muted-foreground uppercase">
                      Location
                    </Label>
                    <p className="text-base">{job.location}</p>
                  </div>
                )}
                {job.salary && (
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-muted-foreground uppercase">
                      Salary Range
                    </Label>
                    <p className="text-base">{job.salary}</p>
                  </div>
                )}
              </div>
            )}

            {/* Job URL */}
            {job.jobUrl && (
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-muted-foreground uppercase">
                  Job URL
                </Label>
                <a
                  href={job.jobUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline inline-flex items-center gap-2"
                >
                  <ExternalLink className="h-4 w-4" />
                  View Job Posting
                </a>
              </div>
            )}

            {/* Tags */}
            {job.tags && job.tags.length > 0 && (
              <div className="space-y-3">
                <Label className="text-sm font-semibold text-muted-foreground uppercase">
                  Tags
                </Label>
                <div className="flex flex-wrap gap-2">
                  {job.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 text-sm rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Description */}
            {job.description && (
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-muted-foreground uppercase">
                  Description
                </Label>
                <p className="text-sm text-foreground whitespace-pre-wrap">
                  {job.description}
                </p>
              </div>
            )}

            {/* Notes */}
            {job.notes && (
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-muted-foreground uppercase">
                  Personal Notes
                </Label>
                <p className="text-sm text-foreground whitespace-pre-wrap">
                  {job.notes}
                </p>
              </div>
            )}
          </div>

          <DialogFooter className="border-t border-white/10 pt-4">
            <Button
              type="button"
              onClick={() => setIsViewing(false)}
              className="bg-gradient-to-r from-primary to-primary/90 hover:shadow-lg hover:shadow-primary/20 font-medium rounded-lg"
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>{" "}
    </>
  );
}
