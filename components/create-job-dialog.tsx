"use client";

import { Plus } from "lucide-react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import React, { useState } from "react";
import { createJobApplication } from "@/lib/actions/job-applications";

interface CreateJobApplicationDialogProps {
  columnId: string;
  boardId: string;
}

const INITIAL_FORM_DATA = {
  company: "",
  position: "",
  location: "",
  notes: "",
  salary: "",
  jobUrl: "",
  tags: "",
  description: "",
};

export default function CreateJobApplicationDialog({
  columnId,
  boardId,
}: CreateJobApplicationDialogProps) {
  const [open, setOpen] = useState<boolean>(false);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      const result = await createJobApplication({
        ...formData,
        columnId,
        boardId,
        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag.length > 0),
      });

      if (!result.error) {
        setFormData(INITIAL_FORM_DATA);
        setOpen(false);
      } else {
        console.error("Failed to create job: ", result.error);
      }
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-transparent hover:bg-white/10 text-foreground border-0 rounded-lg font-medium transition-all duration-300">
          <Plus className="mr-2 h-4 w-4" />
          Add Job Application
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl bg-gradient-to-br from-white/90 via-white/80 to-white/70 dark:from-zinc-950/90 dark:via-zinc-950/80 dark:to-zinc-950/70 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-2xl">
        <DialogHeader className="border-b border-white/10 pb-4">
          <DialogTitle className="text-2xl font-bold">
            Add Job Application
          </DialogTitle>
          <DialogDescription className="text-base">
            Track a new job opportunity and monitor your progress
          </DialogDescription>
        </DialogHeader>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-6">
            {/* Required Fields */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                Required Information
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="company" className="font-medium">
                    Company *
                  </Label>
                  <Input
                    id="company"
                    required
                    placeholder="e.g., Google, Microsoft"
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
                    placeholder="e.g., Senior Developer"
                    value={formData.position}
                    onChange={(e) =>
                      setFormData({ ...formData, position: e.target.value })
                    }
                    className="bg-white/50 dark:bg-white/5 border-white/20 dark:border-white/10 backdrop-blur-sm focus:border-primary/50 focus:ring-primary/20 rounded-lg"
                  />
                </div>
              </div>
            </div>

            {/* Location & Salary */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                Details
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location" className="font-medium">
                    Location
                  </Label>
                  <Input
                    id="location"
                    placeholder="e.g., San Francisco, Remote"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                    className="bg-white/50 dark:bg-white/5 border-white/20 dark:border-white/10 backdrop-blur-sm focus:border-primary/50 focus:ring-primary/20 rounded-lg"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="salary" className="font-medium">
                    Salary Range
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
            </div>

            {/* Tags & Description */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                Additional Info
              </h3>
              <div className="space-y-2">
                <Label htmlFor="tags" className="font-medium">
                  Tags
                </Label>
                <Input
                  id="tags"
                  placeholder="e.g., React, TypeScript, Remote (comma-separated)"
                  value={formData.tags}
                  onChange={(e) =>
                    setFormData({ ...formData, tags: e.target.value })
                  }
                  className="bg-white/50 dark:bg-white/5 border-white/20 dark:border-white/10 backdrop-blur-sm focus:border-primary/50 focus:ring-primary/20 rounded-lg"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description" className="font-medium">
                  Job Description
                </Label>
                <Textarea
                  id="description"
                  rows={3}
                  placeholder="Brief description of the role and responsibilities..."
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="bg-white/50 dark:bg-white/5 border-white/20 dark:border-white/10 backdrop-blur-sm focus:border-primary/50 focus:ring-primary/20 rounded-lg resize-none"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes" className="font-medium">
                  Personal Notes
                </Label>
                <Textarea
                  id="notes"
                  rows={3}
                  placeholder="Add your thoughts about this opportunity..."
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                  className="bg-white/50 dark:bg-white/5 border-white/20 dark:border-white/10 backdrop-blur-sm focus:border-primary/50 focus:ring-primary/20 rounded-lg resize-none"
                />
              </div>
            </div>
          </div>

          <DialogFooter className="border-t border-white/10 pt-4 gap-3 sm:gap-0">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="border-white/20 dark:border-white/10 hover:bg-white/5 rounded-lg"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-gradient-to-r from-primary to-primary/90 hover:shadow-lg hover:shadow-primary/20 font-medium rounded-lg"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Application
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
