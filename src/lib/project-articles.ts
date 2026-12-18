export type ProjectArticle = {
  repo: string;
  caption: string;
  video?: { id: string; title: string; href: string; note: string };
  sections: { id: string; title: string; paragraphs: string[]; code?: string }[];
  gallery?: { src: string; alt: string; caption: string; width: number; height: number }[];
};

export const projectArticles: Record<string, ProjectArticle> = {
  distill: {
    repo: "https://github.com/modelpath-dev/Distill",
    video: { id: "7535090770299604992", title: "Distill walkthrough", href: "https://www.linkedin.com/posts/its-chandan_brew-ugcPost-7535090770299604992-VoFQ/", note: "The original narrated walkthrough from my LinkedIn post. The current training path uses LoRA fine-tuning; the implementation and evaluation details are documented below." },
    gallery: [{ src: "/work/distill-repository.png", alt: "Distill public repository README", caption: "Screenshot of the public repository and setup documentation, captured on 18 December 2026.", width: 1280, height: 800 }],
    caption: "Repository demo illustration. The capture proxy is real; the upstream reply is synthetic. This example demonstrates capture and secret scrubbing, with no training or model evaluation.",
    sections: [
      { id: "problem", title: "Start with a repeated task", paragraphs: [
        "Commit messages, short summaries, and recurring transformations often have a narrow output format. Distill collects examples of those tasks while a cloud model continues answering the original requests. The goal is to train and evaluate a smaller, task-specific model from those examples.",
        "This is supervised fine-tuning on captured input/output pairs. A cache returns a previous answer; an adapter changes how the local model responds to a new input. That difference makes a held-out evaluation necessary."
      ] },
      { id: "capture", title: "What the proxy records", paragraphs: [
        "A client sends supported API requests through a proxy on localhost:7777. Responses pass through to the client, while captured requests and responses are scrubbed and stored in a local SQLite database. Task grouping separates repeated patterns into datasets.",
        "The capture path excludes incomplete responses and multi-step agent turns from training examples. Secret scrubbing uses gitleaks rules; raw capture retention defaults to 90 days. Local storage still needs care: a detector cannot guarantee that every sensitive value has been removed.",
        "Only traffic that actually passes through the proxy can be captured. Cursor's server-side chat does not take this route, and API-key Codex configuration is distinct from a built-in subscription-backed Codex integration."
      ] },
      { id: "training", title: "Train locally, then compare", paragraphs: [
        "On Apple Silicon, MLX and mlx-lm train a LoRA adapter: a small set of additional trainable weights attached to the base model. The adapter specializes a task without requiring a full-model training run.",
        "A deterministic 15% split holds examples out of training. Evaluation compares the adapted model with the base model and captured cloud-model answers. The readiness rules require at least 30 held-out examples, a match score of at least 0.5 that improves on the base, and an output-format pass rate of at least 98% or the teacher's rate if lower. Code tasks also have a Python parse check.",
        "These are acceptance rules, not a claim that every task will pass. Matching a recorded answer is also an imperfect measure of correctness; a task-specific test or human review may expose failures that a similarity score misses."
      ] },
      { id: "use", title: "Approval is a separate step", paragraphs: [
        "The proxy does not automatically substitute a local answer for a cloud answer. A supported local workflow, such as the commit-message hook, uses an explicitly approved run. Pinning that run makes the behavior reproducible, and rollback removes the approval when a result is no longer acceptable.",
        "The commands below show the lifecycle. Training and evaluation require a collected task with enough suitable examples; these commands are not evidence of a completed benchmark. Python 3.12+ and Apple Silicon are the documented training environment."
      ], code: "brew install modelpath-dev/tap/distill\ndistill init\ndistill start\ndistill status\ndistill train commit-message\ndistill eval commit-message\ndistill approve commit-message --hook\ndistill rollback commit-message" },
      { id: "measure", title: "What I would measure for each task", paragraphs: [
        "Track task success on unseen inputs, output-format failures, latency, memory, and the cost of the cloud requests the local workflow actually replaces. Keep the base model, adapter run, dataset split, and evaluation configuration with each result.",
        "A useful adapter can be narrow. The engineering decision is whether it earns a specific job, with a way to detect regressions and return to the previous workflow. This report does not claim a measured reduction in API spend."
      ] },
    ],
  },
  shieldprompt: {
    repo: "https://github.com/modelpath-dev/ShieldPrompt",
    gallery: [{ src: "/work/shieldprompt-repository.png", alt: "ShieldPrompt public repository README", caption: "Screenshot of the public repository and setup documentation, captured on 18 December 2026.", width: 1280, height: 800 }],
    caption: "Repository demo illustration using a synthetic email address. The response is a local stand-in; no model is called. The example demonstrates an email-only masking round trip.",
    sections: [
      { id: "boundary", title: "Put the boundary before the model call", paragraphs: [
        "An application may need an LLM to draft a response without sending the email address, phone number, or account details that appear in the source text. ShieldPrompt replaces detected values with placeholders before the application sends that text to a model.",
        "The original values remain in a local vault. When a response contains those placeholders, the application restores the values locally. The model can refer to an entity consistently without needing the original value."
      ] },
      { id: "detection", title: "Detection and reversible substitution", paragraphs: [
        "The detection stack combines pattern rules with Microsoft Presidio and spaCy named-entity recognition, with an optional Hugging Face fallback. Card-number checks can use the Luhn checksum. Patterns are useful for structured values; entity recognition covers text that does not have a fixed format.",
        "A request- or session-scoped, in-memory vault maps a placeholder such as [EMAIL_ADDRESS_1] back to its original value. Repeated references can use a stable token inside that scope. Separate vaults prevent one request's mappings from becoming another request's context."
      ], code: "Original:  Send the receipt to alice@example.com.\nMasked:    Send the receipt to [EMAIL_ADDRESS_1].\nReply:     I'll send the receipt to [EMAIL_ADDRESS_1].\nRestored:  I'll send the receipt to alice@example.com." },
      { id: "integration", title: "Choose the integration point deliberately", paragraphs: [
        "The project provides a Python library, CLI, FastAPI middleware, and MCP tools. The library gives the calling application direct control over when masking and restoration happen. Middleware puts that behavior at an HTTP boundary; streaming responses retain placeholders for client-side restoration.",
        "An MCP tool is not an interceptor. If raw text has already been included in a prompt, invoking a masking tool afterward cannot undo that disclosure. Mask before the model request, and keep both the raw text and vault outside files the model can access."
      ] },
      { id: "limits", title: "Test misses as carefully as successful masks", paragraphs: [
        "Detection can miss sensitive information or mask harmless text. An email-only demo establishes that one round trip works; it does not establish coverage for names, addresses, identifiers, or a particular industry's documents.",
        "An integration should test representative inputs, overlaps between detected entities, repeated values, altered placeholders, and concurrent requests. Review the masked text itself. A restored response that looks correct does not prove that every sensitive value was removed from the outgoing prompt.",
        "The repository includes tests for detection, vault isolation, CLI behavior, middleware, and MCP boundaries. Those implementation checks complement application-specific evaluation; they do not establish regulatory compliance."
      ] },
    ],
  },
  facematch: {
    repo: "https://github.com/modelpath-dev/Facematch",
    caption: "Screenshot of the public FaceAnalyzer implementation. Production customer documents are not shown; the public project is a processing pipeline rather than a dashboard.",
    sections: [
      { id: "context", title: "The production problem", paragraphs: [
        "Facematch is used in production at a fintech startup to compare faces across Aadhaar, PAN, voter ID, and application forms. The photographs can be small, blurry, rotated, or embedded inside a larger document image.",
        "The task has two distinct parts: locate a usable face, then compare its representation with another face. A successful detector does not establish that two people are the same, and a matching score does not establish whether the document is genuine."
      ] },
      { id: "pipeline", title: "From a document to an embedding", paragraphs: [
        "Input handlers accept a folder or JSON description. The extraction layer supports images, PDF pages through pdf2image, and images embedded in Excel workbooks through openpyxl. This gives the face engine an image to process regardless of the original container.",
        "RetinaFace locates faces. Rotation handling tries alternate orientations before DeepFace produces aligned ArcFace embeddings. An embedding is a numerical representation designed to make images of the same identity comparable without comparing raw pixels directly.",
        "The public analyzer applies checks for detection confidence, minimum face dimensions, and the face's area relative to the image. Its defaults include a 30-pixel minimum face dimension and a 0.5 minimum positive detection confidence. A zero or missing confidence is handled more leniently, so this is not an absolute confidence gate. When several candidates survive, it keeps the one with the highest quality score."
      ] },
      { id: "matching", title: "Distance, threshold, and the decision", paragraphs: [
        "The implementation computes cosine similarity from the two embedding vectors, then cosine distance as one minus that similarity. It reports a match when distance is strictly below the configured threshold; the public default is 0.60. Lower thresholds are stricter.",
        "A zero-norm embedding returns a non-match. The distance, threshold, and similarity are retained in the result. Similarity is not a calibrated probability that the identity is correct, and detector confidence describes the detection step rather than the identity decision."
      ], code: "similarity = dot(a, b) / (norm(a) * norm(b))\ndistance = 1 - similarity\nverified = distance < match_threshold" },
      { id: "quality", title: "Blur is still a limitation", paragraphs: [
        "Embeddings help compare faces across changes in pose, lighting, and image quality. They cannot reconstruct identity evidence that the image never captured. A face that passes a size check may still lack enough detail for a reliable match.",
        "Thresholds should be evaluated on representative document pairs, including different people, repeated scans, poor lighting, and tiny crops. Measure false matches and false non-matches separately, and inspect results by document type and image quality. Ambiguous cases need a review path.",
        "This article records the production use case and the public implementation. It does not publish private documents, a client name, or an accuracy claim; no representative production benchmark is included here."
      ] },
      { id: "run", title: "Reproduce the processing path", paragraphs: [
        "The repository contains the environment requirements and input schemas. The two entry points below write a JSON report. Use consented, non-sensitive fixtures when evaluating the pipeline; model downloads and PDF system dependencies are part of the setup."
      ], code: "python main.py --mode folder --input ./fixtures --output ./results.json\npython main.py --mode json --input ./input.json --output ./results.json" },
    ],
  },
  "bitwiser-1q1": {
    repo: "https://github.com/modelpath-dev/Bitwiser-1q1",
    video: { id: "7459706804206243840", title: "BitWiser application demo", href: "https://www.linkedin.com/posts/its-chandan_ai-llm-opensource-ugcPost-7459706804206243840-LzDB/", note: "The original application demo from my LinkedIn post. Compression and generation figures in the recording describe that run and are not guarantees for other models or hardware." },
    caption: "Screenshot from the repository's side-by-side playground, comparing Q4_K_M and IQ1_S. The displayed generation rates belong to the pictured run, not a general performance guarantee. In light mode, the screenshot palette is adapted from the original dark interface; its content is unchanged.",
    gallery: [
      { src: "/work/bitwiser-1.png", alt: "BitWiser model discovery and selection screen", caption: "Model discovery: selecting a local model for the workflow.", width: 2940, height: 1664 },
      { src: "/work/bitwiser-2.png", alt: "BitWiser calibration and compression interface", caption: "Compression: configuring the quantization workflow before comparing outputs.", width: 2938, height: 1652 },
    ],
    sections: [
      { id: "purpose", title: "A workbench for local models", paragraphs: [
        "BitWiser discovers Ollama and on-disk GGUF models, runs importance-matrix calibration, and invokes llama.cpp quantization. A React interface and FastAPI backend expose the workflow and a side-by-side playground for inspecting the original and compressed models.",
        "On a Mac, llama.cpp uses Metal for supported GPU acceleration. Linux configurations can use CUDA or CPU execution. GGUF is the file format holding model tensors and metadata; llama.cpp is the inference and quantization runtime."
      ] },
      { id: "algorithm", title: "What calibration changes", paragraphs: [
        "Post-training quantization represents model weights using fewer bits. That reduces weight storage, but introduces approximation error. The IQ1_S format is an aggressive option with storage overhead beyond an ideal one-bit-per-weight calculation.",
        "Importance-matrix calibration runs representative text through the source model to estimate which weight errors matter more. The quantizer uses that information when constructing the compressed representation. Calibration text should resemble the work the model will do.",
        "This is post-training GGUF quantization. It does not train a BitNet architecture, and compression is not lossless. The output is a different numerical approximation of the model, with behavior that must be checked."
      ] },
      { id: "comparison", title: "Compare behavior as well as file size", paragraphs: [
        "The playground makes differences visible: give the models the same prompt and inspect their outputs alongside generation speed and memory observations. A fluent response can still be wrong, omit a constraint, or fail to produce a valid tool call.",
        "For a useful evaluation, fix the model revision, prompt template, context length, generation settings, runtime revision, hardware, and calibration corpus. Compare task success and output validity as well as time to first token, generation speed, peak memory, and final file size.",
        "The repository contains reported compression and throughput figures, but this article does not present them as a newly reproduced benchmark. The screenshots are evidence of the application workflow; one displayed rate cannot establish performance on another machine or task."
      ] },
      { id: "tradeoffs", title: "Choose the precision that passes the task", paragraphs: [
        "An IQ1_S model may fit a smaller memory budget while losing behavior that matters to an application. Include a less aggressive baseline, such as Q4_K_M, before choosing the smallest file.",
        "A local interactive playground is also different from a production service. Persistent model loading, concurrent requests, conversation templates, tool calls, and error handling need evaluation in the intended serving environment. A compression result alone does not establish that deployment is ready."
      ] },
    ],
  },
};
