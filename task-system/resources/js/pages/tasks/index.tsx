import { Form, Head, Link } from '@inertiajs/react';
import {
    ArrowDown,
    ArrowUp,
    CalendarDays,
    Check,
    Circle,
    ListTodo,
    Pencil,
    Plus,
    Search,
    Trash2,
} from 'lucide-react';
import TaskController from '@/actions/App/Http/Controllers/TaskController';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/lib/i18n';
import { create, index as tasksIndex } from '@/routes/tasks';
import type { TaskFormData } from '@/components/tasks/task-form';

type TaskFilters = {
    search: string;
    status: string;
    priority: string;
};

type TaskCounts = {
    all: number;
    todo: number;
    in_progress: number;
    done: number;
};

type TaskPage = {
    data: TaskFormData[];
    current_page: number;
    last_page: number;
    from: number | null;
    to: number | null;
    total: number;
    prev_page_url: string | null;
    next_page_url: string | null;
};

type TaskPageProps = {
    tasks: TaskPage;
    filters: TaskFilters;
    counts: TaskCounts;
};

function priorityStyle(priority: TaskFormData['priority']) {
    switch (priority) {
        case 'high':
            return 'bg-rose-50 text-rose-700 ring-rose-600/10';
        case 'medium':
            return 'bg-amber-50 text-amber-700 ring-amber-600/10';
        case 'low':
            return 'bg-slate-100 text-slate-600 ring-slate-500/10';
    }
}

function statusStyle(status: TaskFormData['status']) {
    switch (status) {
        case 'in_progress':
            return 'bg-indigo-50 text-indigo-700';
        case 'done':
            return 'bg-emerald-50 text-emerald-700';
        case 'todo':
            return 'bg-slate-100 text-slate-600';
    }
}

function formatDueDate(dueDate: string | null, locale: string): string {
    if (dueDate === null) {
        return locale === 'pt-PT' ? 'Sem data limite' : 'No due date';
    }

    return new Intl.DateTimeFormat(locale, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    }).format(new Date(`${dueDate}T00:00:00`));
}

export default function TasksIndex({ tasks, filters, counts }: TaskPageProps) {
    const { locale, t } = useTranslation();
    const filterHref = (status: string) => {
        const params = new URLSearchParams();

        if (filters.search) params.set('search', filters.search);
        if (status) params.set('status', status);
        if (filters.priority) params.set('priority', filters.priority);

        const query = params.toString();
        return query ? `${tasksIndex.url()}?${query}` : tasksIndex();
    };
    const statusFilters = [
        { label: t('All tasks'), value: '', count: counts.all },
        { label: t('To do'), value: 'todo', count: counts.todo },
        {
            label: t('In progress'),
            value: 'in_progress',
            count: counts.in_progress,
        },
        { label: t('Done'), value: 'done', count: counts.done },
    ];

    return (
        <>
            <Head title={t('All tasks')} />

            <main className="min-h-full bg-[#f7f8fc] px-4 py-7 text-slate-900 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-[1440px] space-y-6">
                    <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                        <div>
                            <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-indigo-600 uppercase">
                                <ListTodo className="size-4" />
                                {t('Workspace')}
                            </p>
                            <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
                                {t('All tasks')}
                            </h1>
                            <p className="mt-1.5 text-sm text-slate-500 sm:text-base">
                                {t(
                                    'Plan, prioritize, and keep every task moving.',
                                )}
                            </p>
                        </div>
                        <Button
                            asChild
                            className="h-10 w-fit rounded-xl bg-indigo-600 px-4 text-white hover:bg-indigo-700"
                        >
                            <Link href={create()}>
                                <Plus className="size-4" />
                                {t('Add a task')}
                            </Link>
                        </Button>
                    </section>

                    <section
                        aria-label={t('Filter tasks by status')}
                        className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
                    >
                        {statusFilters.map((filter) => {
                            const selected = filters.status === filter.value;

                            return (
                                <Link
                                    key={filter.value || 'all'}
                                    href={filterHref(filter.value)}
                                    aria-current={selected ? 'page' : undefined}
                                    className={`rounded-2xl border bg-white p-4 shadow-sm shadow-slate-950/[0.02] transition ${
                                        selected
                                            ? 'border-indigo-200 ring-2 ring-indigo-100'
                                            : 'border-slate-200/80 hover:border-slate-300'
                                    }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium text-slate-500">
                                            {filter.label}
                                        </span>
                                        <span
                                            className={`text-xs font-semibold ${selected ? 'text-indigo-600' : 'text-slate-400'}`}
                                        >
                                            {filter.count}
                                        </span>
                                    </div>
                                    <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
                                        {String(filter.count).padStart(2, '0')}
                                    </p>
                                </Link>
                            );
                        })}
                    </section>

                    <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-950/[0.025]">
                        <div className="flex flex-col gap-4 border-b border-slate-100 px-5 py-5 sm:px-6">
                            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                                <div>
                                    <h2 className="text-base font-semibold text-slate-900">
                                        {t('Task list')}
                                    </h2>
                                    <p className="mt-1 text-sm text-slate-500">
                                        {tasks.total === 0
                                            ? t('No matching tasks')
                                            : `${tasks.total} ${t(tasks.total === 1 ? 'task in your workspace' : 'tasks in your workspace')}`}
                                    </p>
                                </div>

                                <Form
                                    action={tasksIndex()}
                                    method="get"
                                    className="flex flex-col gap-2 sm:flex-row"
                                >
                                    {filters.status && (
                                        <input
                                            type="hidden"
                                            name="status"
                                            value={filters.status}
                                        />
                                    )}
                                    <label className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 px-3 text-slate-400 focus-within:border-indigo-300 focus-within:ring-2 focus-within:ring-indigo-100 sm:w-56">
                                        <Search className="size-4 shrink-0" />
                                        <input
                                            type="search"
                                            name="search"
                                            defaultValue={filters.search}
                                            placeholder={t('Search tasks')}
                                            aria-label={t('Search tasks')}
                                            className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                                        />
                                    </label>
                                    <select
                                        name="priority"
                                        defaultValue={filters.priority}
                                        aria-label={t('Filter by priority')}
                                        className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-600 outline-none focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100"
                                    >
                                        <option value="">
                                            {t('All priorities')}
                                        </option>
                                        <option value="high">
                                            {t('High priority')}
                                        </option>
                                        <option value="medium">
                                            {t('Medium priority')}
                                        </option>
                                        <option value="low">
                                            {t('Low priority')}
                                        </option>
                                    </select>
                                    <Button
                                        type="submit"
                                        variant="outline"
                                        className="h-10 rounded-xl border-slate-200 px-4"
                                    >
                                        {t('Apply')}
                                    </Button>
                                </Form>
                            </div>
                        </div>

                        {tasks.data.length > 0 ? (
                            <>
                                <div className="hidden grid-cols-[minmax(0,1fr)_130px_140px_130px_80px] items-center gap-4 bg-slate-50/80 px-6 py-3 text-[11px] font-semibold tracking-wide text-slate-400 uppercase md:grid">
                                    <span>{t('Task')}</span>
                                    <span>{t('Priority')}</span>
                                    <span>{t('Status')}</span>
                                    <span>{t('Due date')}</span>
                                    <span className="text-right">
                                        {t('Manage')}
                                    </span>
                                </div>

                                <div className="divide-y divide-slate-100">
                                    {tasks.data.map((task) => (
                                        <article
                                            key={task.id}
                                            className="grid gap-3 px-5 py-4 transition hover:bg-slate-50/70 md:grid-cols-[minmax(0,1fr)_130px_140px_130px_80px] md:items-center md:gap-4 md:px-6"
                                        >
                                            <div className="flex min-w-0 items-start gap-3">
                                                <Form
                                                    {...TaskController.toggle.form(
                                                        task.id,
                                                    )}
                                                    options={{
                                                        preserveScroll: true,
                                                    }}
                                                    className="mt-0.5 shrink-0"
                                                >
                                                    <button
                                                        type="submit"
                                                        aria-label={
                                                            task.status ===
                                                            'done'
                                                                ? t(
                                                                      'Reopen {title}',
                                                                      {
                                                                          title: task.title,
                                                                      },
                                                                  )
                                                                : t(
                                                                      'Complete {title}',
                                                                      {
                                                                          title: task.title,
                                                                      },
                                                                  )
                                                        }
                                                        className={`flex size-[18px] items-center justify-center rounded-full border transition ${
                                                            task.status ===
                                                            'done'
                                                                ? 'border-emerald-500 bg-emerald-500 text-white'
                                                                : 'border-slate-300 text-transparent hover:border-indigo-400'
                                                        }`}
                                                    >
                                                        <Check className="size-3" />
                                                    </button>
                                                </Form>
                                                <div className="min-w-0">
                                                    <h3
                                                        className={`truncate text-sm font-medium ${
                                                            task.status ===
                                                            'done'
                                                                ? 'text-slate-400 line-through'
                                                                : 'text-slate-800'
                                                        }`}
                                                    >
                                                        {task.title}
                                                    </h3>
                                                    <p className="mt-1 line-clamp-1 text-xs text-slate-400">
                                                        {task.description ||
                                                            t('No description')}
                                                    </p>
                                                    <div className="mt-2 flex flex-wrap items-center gap-2 md:hidden">
                                                        <span
                                                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold capitalize ring-1 ring-inset ${priorityStyle(task.priority)}`}
                                                        >
                                                            {t(
                                                                task.priority ===
                                                                    'high'
                                                                    ? 'High'
                                                                    : task.priority ===
                                                                        'medium'
                                                                      ? 'Medium'
                                                                      : 'Low',
                                                            )}
                                                        </span>
                                                        <span
                                                            className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${statusStyle(task.status)}`}
                                                        >
                                                            {t(
                                                                task.status ===
                                                                    'todo'
                                                                    ? 'To do'
                                                                    : task.status ===
                                                                        'in_progress'
                                                                      ? 'In progress'
                                                                      : 'Done',
                                                            )}
                                                        </span>
                                                        <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">
                                                            <CalendarDays className="size-3" />
                                                            {formatDueDate(
                                                                task.due_date,
                                                                locale,
                                                            )}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="hidden md:block">
                                                <span
                                                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize ring-1 ring-inset ${priorityStyle(task.priority)}`}
                                                >
                                                    {t(
                                                        task.priority === 'high'
                                                            ? 'High'
                                                            : task.priority ===
                                                                'medium'
                                                              ? 'Medium'
                                                              : 'Low',
                                                    )}
                                                </span>
                                            </div>
                                            <div className="hidden md:block">
                                                <span
                                                    className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${statusStyle(task.status)}`}
                                                >
                                                    {t(
                                                        task.status === 'todo'
                                                            ? 'To do'
                                                            : task.status ===
                                                                'in_progress'
                                                              ? 'In progress'
                                                              : 'Done',
                                                    )}
                                                </span>
                                            </div>
                                            <div className="hidden items-center gap-1.5 text-xs text-slate-500 md:flex">
                                                <CalendarDays className="size-3.5 text-slate-400" />
                                                {formatDueDate(
                                                    task.due_date,
                                                    locale,
                                                )}
                                            </div>

                                            <div className="flex items-center gap-1 md:justify-end">
                                                <Link
                                                    href={TaskController.edit.url(
                                                        task.id,
                                                    )}
                                                    aria-label={t(
                                                        'Edit {title}',
                                                        { title: task.title },
                                                    )}
                                                    className="flex size-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600"
                                                >
                                                    <Pencil className="size-4" />
                                                </Link>
                                                <Form
                                                    {...TaskController.destroy.form(
                                                        task.id,
                                                    )}
                                                    options={{
                                                        preserveScroll: true,
                                                    }}
                                                >
                                                    <button
                                                        type="submit"
                                                        aria-label={t(
                                                            'Delete {title}',
                                                            {
                                                                title: task.title,
                                                            },
                                                        )}
                                                        onClick={(event) => {
                                                            if (
                                                                !window.confirm(
                                                                    t(
                                                                        'Delete "{title}"? This cannot be undone.',
                                                                        {
                                                                            title: task.title,
                                                                        },
                                                                    ),
                                                                )
                                                            ) {
                                                                event.preventDefault();
                                                            }
                                                        }}
                                                        className="flex size-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                                                    >
                                                        <Trash2 className="size-4" />
                                                    </button>
                                                </Form>
                                            </div>
                                        </article>
                                    ))}
                                </div>
                            </>
                        ) : (
                            <div className="px-6 py-16 text-center">
                                <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                                    {filters.search ||
                                    filters.status ||
                                    filters.priority ? (
                                        <Search className="size-5" />
                                    ) : (
                                        <Circle className="size-5" />
                                    )}
                                </span>
                                <h3 className="mt-4 text-sm font-semibold text-slate-800">
                                    {filters.search ||
                                    filters.status ||
                                    filters.priority
                                        ? t('No tasks match these filters')
                                        : t('Your task list is clear')}
                                </h3>
                                <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500">
                                    {filters.search ||
                                    filters.status ||
                                    filters.priority
                                        ? t(
                                              'Try adjusting your search or filters.',
                                          )
                                        : t(
                                              'Add your first task to make a plan and get started.',
                                          )}
                                </p>
                                <Button
                                    asChild
                                    className="mt-5 h-10 rounded-xl bg-indigo-600 px-4 text-white hover:bg-indigo-700"
                                >
                                    <Link
                                        href={
                                            filters.search ||
                                            filters.status ||
                                            filters.priority
                                                ? tasksIndex()
                                                : create()
                                        }
                                    >
                                        <Plus className="size-4" />
                                        {filters.search ||
                                        filters.status ||
                                        filters.priority
                                            ? t('Clear filters')
                                            : t('Create your first task')}
                                    </Link>
                                </Button>
                            </div>
                        )}

                        <div className="flex flex-col gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                            <span className="text-xs text-slate-400">
                                {tasks.from === null
                                    ? t('No tasks to show')
                                    : t(
                                          'Showing {from}–{to} of {total} tasks',
                                          {
                                              from: tasks.from,
                                              to: tasks.to ?? tasks.from,
                                              total: tasks.total,
                                          },
                                      )}
                            </span>
                            <div className="flex items-center gap-2">
                                <Link
                                    href={tasks.prev_page_url ?? tasksIndex()}
                                    preserveScroll
                                    aria-disabled={tasks.prev_page_url === null}
                                    className={`inline-flex h-8 items-center gap-1 rounded-lg border px-3 text-xs font-medium ${
                                        tasks.prev_page_url === null
                                            ? 'pointer-events-none border-slate-100 text-slate-300'
                                            : 'border-slate-200 text-slate-600 transition hover:bg-slate-50'
                                    }`}
                                >
                                    <ArrowUp className="size-3.5 -rotate-90" />
                                    {t('Previous')}
                                </Link>
                                <span className="px-1 text-xs text-slate-400">
                                    {t('Page {current} of {last}', {
                                        current: tasks.current_page,
                                        last: tasks.last_page,
                                    })}
                                </span>
                                <Link
                                    href={tasks.next_page_url ?? tasksIndex()}
                                    preserveScroll
                                    aria-disabled={tasks.next_page_url === null}
                                    className={`inline-flex h-8 items-center gap-1 rounded-lg border px-3 text-xs font-medium ${
                                        tasks.next_page_url === null
                                            ? 'pointer-events-none border-slate-100 text-slate-300'
                                            : 'border-slate-200 text-slate-600 transition hover:bg-slate-50'
                                    }`}
                                >
                                    {t('Next')}
                                    <ArrowDown className="size-3.5 -rotate-90" />
                                </Link>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </>
    );
}

TasksIndex.layout = {
    breadcrumbs: [{ title: 'Tasks', href: tasksIndex() }],
};
