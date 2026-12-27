import type { VideoRequest } from "@/lib/video/model";

/** A generation as kept in this browser, including the finished clip. */
export type StoredGeneration = {
  id: string;
  createdAt: number;
  request: VideoRequest;
  /** Opaque AI Gateway reference used to ask for the status. */
  operation: unknown;
  status: "generating" | "done" | "error";
  error?: string;
  /** The render may still be fine: we only lost track of it. */
  canResume?: boolean;
  video?: Blob;
};

const DB_NAME = "openstudio";
const STORE = "generations";

function openDatabase() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE, { keyPath: "id" });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function run<T>(mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest<T>) {
  const database = await openDatabase();
  try {
    return await new Promise<T>((resolve, reject) => {
      const transaction = database.transaction(STORE, mode);
      const request = action(transaction.objectStore(STORE));
      transaction.oncomplete = () => resolve(request.result);
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
    });
  } finally {
    database.close();
  }
}

export async function loadGenerations() {
  const items = await run<StoredGeneration[]>("readonly", (store) => store.getAll());
  return items.sort((a, b) => b.createdAt - a.createdAt);
}

export async function saveGeneration(generation: StoredGeneration) {
  await run("readwrite", (store) => store.put(generation));
}

export async function deleteGeneration(id: string) {
  await run("readwrite", (store) => store.delete(id));
}
