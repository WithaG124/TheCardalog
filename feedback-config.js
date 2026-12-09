// The Feedback page's two settings.
//   worker: the address of your feedback service (the Cloudflare Worker in feedback-worker/). Empty: the form waits.
//   repo:   the public GitHub repository whose issues (labelled "feedback") are the reports and your replies.
window.FEEDBACK = {
  worker: "https://cardalog-feedback.geoffreybogner.workers.dev",
  repo: "WithaG124/TheCardalog"
};
