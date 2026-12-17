export interface AdminFormState {
  values: Record<string, string>;
  fieldErrors: Record<string, string>;
  error?: string;
}

export interface AdminEditSnapshot {
  id: string;
  payload: Readonly<Record<string, string>>;
}
