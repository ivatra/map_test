import { ref } from "vue";

export function useFileDrop(onFile: (file: File) => void) {
  const isDragging = ref(false);

  function handleDragOver() {
    isDragging.value = true;
  }

  function handleDragLeave(event: DragEvent) {
    const next = event.relatedTarget;
    const root = event.currentTarget;

    if (next instanceof Node && root instanceof Node && root.contains(next))
      return;

    isDragging.value = false;
  }

  function handleDrop(event: DragEvent) {
    isDragging.value = false;

    const file = event.dataTransfer?.files[0];

    if (file) onFile(file);
  }

  return { isDragging, handleDragOver, handleDragLeave, handleDrop };
}
