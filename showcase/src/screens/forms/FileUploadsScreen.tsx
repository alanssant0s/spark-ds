import { CardStack } from "./parts/layout";
import { DropzoneCard } from "./parts/upload/DropzoneCard";
import { FilepondCard } from "./parts/upload/FilepondCard";

/** form-fileuploads: Dropzone e Filepond. */
export default function FileUploadsScreen() {
  return (
    <CardStack>
      <DropzoneCard />
      <FilepondCard />
    </CardStack>
  );
}
