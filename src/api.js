const BASE = "http://localhost:8000/api/v1";

export const getJobs = () => fetch(`${BASE}/jobs`).then(r => r.json());

export const getJob = (id) => fetch(`${BASE}/jobs/${id}`).then(r => r.json());

export const createJob = (data) =>
  fetch(`${BASE}/jobs`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then(r => r.json());

export const getResumes = () => fetch(`${BASE}/resumes`).then(r => r.json());

export const uploadPdfResume = (formData) =>
  fetch(`${BASE}/resumes/upload-pdf`, {
    method: "POST",
    body: formData,
  }).then(r => r.json());

export const screenJob = (jobId) =>
  fetch(`${BASE}/screen`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ job_id: jobId }),
  }).then(r => r.json());

export const getResults = (jobId) =>
  fetch(`${BASE}/results/${jobId}`).then(r => r.json());

export const submitFeedback = (resultId, data) =>
  fetch(`${BASE}/results/${resultId}/feedback`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then(r => r.json());
