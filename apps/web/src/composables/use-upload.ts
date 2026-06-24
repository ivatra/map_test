import { ref } from "vue";

import type { IFeatureCollection } from "../data/geojson.types";
import { uploadCsv, validateCsvFile } from "../data/upload";

export function useUpload() {
  const isLoading = ref(false);
  const error = ref<string>();

  async function upload(file: File): Promise<IFeatureCollection | null> {
    const problem = validateCsvFile(file);

    if (problem) {
      error.value = problem;

      return null;
    }

    isLoading.value = true;
    error.value = undefined;
    try {
      return await uploadCsv(file);
    } catch (e) {
      error.value = e instanceof Error ? e.message : "Upload failed";

      return null;
    } finally {
      isLoading.value = false;
    }
  }

  return { isLoading, error, upload };
}
