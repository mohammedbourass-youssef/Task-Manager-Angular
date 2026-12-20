import { Component, computed, inject, signal } from '@angular/core';
import { TaskService } from '../../services/task-service';
import { TaskListItem } from '../../components/task-list-item/task-list-item';
import { FilterType } from '../../models/task.model';

@Component({
  selector: 'app-tasks',
  imports: [TaskListItem],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  private readonly tasks = inject(TaskService);
  readonly FilterType = FilterType;
  currentFilter = signal<FilterType>(FilterType.All);
  searchQuery = signal('');

  filtredTasks = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const list = this.tasks.getFiltredData(this.currentFilter());

    if (!query) return list;

    return list.filter(
      (t) =>
        t.title.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query)
    );
  });

  onSearchChange(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchQuery.set(value);
  }

  setFilter(filter: FilterType) {
    this.currentFilter.set(filter);
  }
}