export interface TableEvent {
  id: number;
  action: TableAction;
}

export type TableAction = 'detail' | 'edit' | 'delete';
