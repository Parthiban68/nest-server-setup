export interface ApiResponse<T> {
  data: T;
  date: string;
  statusCode: number;
}
