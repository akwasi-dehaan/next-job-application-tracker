"use client";

import { useState } from "react";
import JobCard from "./components/JobCard";
import AddJobForm from "./components/AddJobForm";
import FilterBar from "./components/FilterBar";

interface Job {
  id: number;
  company: string;
  position: string;
  status: string;
}

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([
    {
      id: 1,
      company: "Apple",
      position: "Software Engineer",
      status: "Applied",
    },
    {
      id: 2,
      company: "Google",
      position: "Frontend Developer",
      status: "Interview",
    },
    {
      id: 3,
      company: "Microsoft",
      position: "Full Stack Engineer",
      status: "Applied",
    },
  ]);

  const [activeFilter, setActiveFilter] = useState<string>("All");

  const addJob = (newJob: {
    company: string;
    position: string;
    status: string;
  }) => {
    const jobWithId = {
      ...newJob,
      id: Date.now(), // Simple ID generation
    };
    setJobs([jobWithId, ...jobs]); // Add to beginning
  };

  const deleteJob = (id: number) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  const filteredJobs =
    activeFilter === "All"
      ? jobs
      : jobs.filter((job) => job.status === activeFilter);

  const jobCounts = {
    All: jobs.length,
    Applied: jobs.filter((job) => job.status === "Applied").length,
    Interview: jobs.filter((job) => job.status === "Interview").length,
    Offer: jobs.filter((job) => job.status === "Offer").length,
    Rejected: jobs.filter((job) => job.status === "Rejected").length,
  };

  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <h1 className="text-4xl font-bold mb-8 text-black">
        Job Application Tracker
      </h1>

      <AddJobForm onAddJob={addJob} />

      <FilterBar
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        jobCounts={jobCounts}
      />

      {filteredJobs.length === 0 ? (
        <div className="text-gray-600 text-center py-12">
          No applications found for {activeFilter} status.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job) => (
            <JobCard
              id={job.id}
              key={job.id}
              company={job.company}
              position={job.position}
              status={job.status}
              onDelete={deleteJob}
            />
          ))}
        </div>
      )}
    </main>
  );
}
