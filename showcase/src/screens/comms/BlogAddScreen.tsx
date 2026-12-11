import { useState, type FormEvent } from "react";
import { Card, Radio, RadioGroup, Select, Switch, TextArea, TextField } from "@ds";
import { BLOG_AUTHOR_CATEGORIES } from "@/data/comms/blog";
import { RichTextEditor } from "./parts/RichTextEditor";
import { ToneButton } from "./parts/ToneButton";

/** Valor inicial fixo do campo de data (o tema usa o "agora" do navegador). */
const DEFAULT_PUBLISH_AT = "2026-12-10T17:35";

const CONTENT_TEMPLATE =
  "<h3>Create, manage, and publish engaging blog articles effortlessly.</h3><p><br></p><ul><li>Write and format posts with an intuitive rich-text editor.</li><li>Organize articles by categories, tags, and authors for easy navigation.</li><li>Built-in SEO tools to help your content rank higher on search engines.</li><li>Preview articles before publishing to ensure perfect layout and style.</li><li>Fully responsive design ensures your blog looks great on any device.</li></ul><p><br></p><p>The Blog Article module helps you create professional-looking posts quickly. Ideal for personal blogs, news platforms, or content-driven websites.</p>";

type PostStatus = "draft" | "published";

const CATEGORY_OPTIONS = [{ value: "", label: "Select category" }, ...BLOG_AUTHOR_CATEGORIES.map((name) => ({ value: name, label: name }))];

const SECTION_HEADING_CLASS = "text-ds-caption font-bold uppercase text-ds-ink-muted-48";

function SectionHeading({ children }: { children: string }) {
  return <h5 className={SECTION_HEADING_CLASS}>{children}</h5>;
}

export default function BlogAddScreen() {
  const [status, setStatus] = useState<PostStatus>("draft");
  const [featured, setFeatured] = useState(false);
  const [commentsEnabled, setCommentsEnabled] = useState(true);
  const [category, setCategory] = useState("");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setFeedback("Post saved (demo only).");
  };

  return (
    <div className="mx-auto w-full max-w-288.75 px-3">
      <Card
        title="Create New Blog Post"
        actions={<small className="text-ds-ink-muted-48">Last saved: just now</small>}
      >
        <form onSubmit={handleSubmit} onReset={() => setFeedback("")} className="flex flex-col gap-5">
          <TextField label="Post Title" placeholder="Enter your blog title" />
          <TextField label="Slug" placeholder="e.g. how-to-build-a-blog" />
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
            <TextField label="Author" placeholder="Enter author name" />
            <TextField label="Publish Date & Time" type="datetime-local" defaultValue={DEFAULT_PUBLISH_AT} />
          </div>
          <Select label="Category" options={CATEGORY_OPTIONS} value={category} onValueChange={setCategory} />
          <TextField label="Featured Image" type="file" accept="image/*" hint="Recommended size: 1200x600px" />
          <div>
            <span className="mb-1.5 block font-ds-text text-ds-caption font-semibold text-ds-ink">Post Content</span>
            <RichTextEditor label="Post Content" initialHtml={CONTENT_TEMPLATE} surfaceMinHeightClass="min-h-75" />
          </div>
          <TextArea label="Excerpt (Short Summary)" rows={2} placeholder="Enter a short summary for your post..." />
          <TextField label="Tags" placeholder="e.g. TailwindCSS, web design, ui, frontend" hint="Separate tags with commas." />

          <div className="mt-2.5 flex flex-col gap-5 border-t border-ds-hairline pt-5">
            <SectionHeading>SEO Settings</SectionHeading>
            <TextField label="Meta Title" placeholder="Enter SEO title" />
            <TextArea label="Meta Description" rows={2} placeholder="Short description for search engines" />
            <TextField label="Meta Keywords" placeholder="e.g. blog, TailwindCSS, tutorial" />
          </div>

          <div className="mt-2.5 flex flex-col gap-5 border-t border-ds-hairline pt-5">
            <SectionHeading>Visibility</SectionHeading>
            <Switch label="Mark as Featured Post" checked={featured} onCheckedChange={setFeatured} />
            <Switch label="Allow Comments" checked={commentsEnabled} onCheckedChange={setCommentsEnabled} />
          </div>

          <div className="mt-2.5 flex flex-col gap-5">
            <span className={SECTION_HEADING_CLASS}>Status</span>
            <RadioGroup name="post-status" value={status} onValueChange={(next) => setStatus(next as PostStatus)} direction="horizontal">
              <Radio value="draft" label="Draft" />
              <Radio value="published" label="Published" />
            </RadioGroup>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <ToneButton type="reset" tone="secondary" look="outline">
              Reset
            </ToneButton>
            <ToneButton type="submit" tone="success" onClick={() => setStatus("draft")}>
              Save as Draft
            </ToneButton>
            <ToneButton type="submit" tone="primary" onClick={() => setStatus("published")}>
              Publish Post
            </ToneButton>
          </div>
          {feedback ? (
            <p role="status" className="text-center text-ds-success">
              {feedback}
            </p>
          ) : null}
        </form>
      </Card>
    </div>
  );
}
