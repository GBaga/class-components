export interface CharacterContext {
  name: string;
  height: string;
  mass: string;
  hairColor: string;
  skinColor: string;
  eyeColor: string;
  birthYear: string;
  gender: string;
  filmsCount: number;
  vehiclesCount: number;
  starshipsCount: number;
}

export type ExplanationErrorType =
  | 'missing_config'
  | 'auth_error'
  | 'rate_limited'
  | 'blocked'
  | 'empty_response'
  | 'server_error';

export interface ExplainSuccess {
  explanation: string;
  error?: never;
}

export interface ExplainFailure {
  explanation?: never;
  error: ExplanationErrorType;
}

export type ExplainResult = ExplainSuccess | ExplainFailure;
