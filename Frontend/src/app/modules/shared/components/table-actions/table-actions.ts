import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonConfig } from '../../interfaces/button';
import { TableAction, TableEvent } from '../../interfaces/table';
import { Button } from '../button/button';

@Component({
  selector: 'app-table-actions',
  imports: [Button],
  template: `
    <div class="d-flex justify-content-center gap-2">
      <app-button [config]="configDetailButton" (onClick)="click('detail')" />
      <app-button [config]="configEditButton" (onClick)="click('edit')" />
      <app-button [config]="configDeleteButton" (onClick)="click('delete')" />
    </div>
  `,
})
export class TableActions {
  @Input({ required: true }) id!: number;
  @Output() onAction = new EventEmitter<TableEvent>();

  configDetailButton: ButtonConfig = { id: 'detail', type: 'primary', icon: 'eye', outline: true, size: 'sm' };
  configEditButton: ButtonConfig = { id: 'update', type: 'warning', icon: 'pencil-square', outline: true, size: 'sm' };
  configDeleteButton: ButtonConfig = { id: 'delete', type: 'danger', icon: 'trash', outline: true, size: 'sm' };

  click(action: TableAction): void {
    this.onAction.emit({ id: this.id, action });
  }
}
