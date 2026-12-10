import { Form, Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    CalendarDays,
    Check,
    Clock3,
    ListTodo,
    Plus,
    Search,
    Sparkles,
    Target,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import TaskController from '@/actions/App/Http/Controllers/TaskController';
import { create as createTask, index as tasksIndex } from '@/routes/tasks';
import { dashboard } from '@/routes';
import { useTranslation } from '@/lib/i18n';

type DashboardTask = {
    id: number;
    title: string;
    description: string | null;
    status: 'todo' | 'in_progress' | 'done';
    priority: 'low' | 'medium' | 'high';
    due_date: string | null;
};

type DashboardStats = {
    total: number;
    todo: number;
    in_progress: number;
    done: number;
    completed_this_week: number;
    due_this_week: number;
    overdue: number;
};

type WeeklyActivity = {
    date: string;
    completed: number;
    isToday: boolean;
};

type TaskFilter = 'all' | 'in_progress' | 'todo' | 'done';

function priorityStyle(priority: DashboardTask['priority']) {
    switch (priority) {
        case 'high':
            return 'bg-rose-50 text-rose-700 ring-rose-600/10';
        case 'medium':
            return 'bg-amber-50 text-amber-700 ring-amber-600/10';
        case 'low':
            return 'bg-slate-100 text-slate-600 ring-slate-500/10';
    }
}

function statusStyle(status: DashboardTask['status']) {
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
    }).format(new Date(`${dueDate}T00:00:00`));
}

export default function Dashboard({
    stats,
    tasks,
    weeklyActivity,
}: {
    stats: DashboardStats;
    tasks: DashboardTask[];
    weeklyActivity: WeeklyActivity[];
}) {
    const { locale, t } = useTranslation();
    const [filter, setFilter] = useState<TaskFilter>('all');
    const [query, setQuery] = useState('');

    const filteredTasks = useMemo(() => {
        const searchTerm = query.trim().toLowerCase();

        return tasks.filter((task) => {
            const matchesFilter = filter === 'all' || task.status === filter;
            const matchesSearch =
                searchTerm.length === 0 ||
                `${task.title} ${task.description ?? ''}`
                    .toLowerCase()
                    .includes(searchTerm);

            return matchesFilter && matchesSearch;
        });
    }, [filter, query, tasks]);

    const metrics = [
        {
            label: t('Completed this week'),
            value: stats.completed_this_week,
            note: t('tasks completed'),
            icon: Check,
            iconStyle: 'bg-emerald-50 text-emerald-600',
        },
        {
            label: t('In progress'),
            value: stats.in_progress,
            note: t('active tasks'),
            icon: ListTodo,
            iconStyle: 'bg-indigo-50 text-indigo-600',
        },
        {
            label: t('Due this week'),
            value: stats.due_this_week,
            note: t('not yet completed'),
            icon: CalendarDays,
            iconStyle: 'bg-amber-50 text-amber-600',
        },
        {
            label: t('Overdue'),
            value: stats.overdue,
            note: t('tasks need attention'),
            icon: Clock3,
            iconStyle: 'bg-rose-50 text-rose-600',
        },
    ];

    const statusItems = [
        { label: t('To do'), value: stats.todo, color: 'bg-slate-300' },
        {
            label: t('In progress'),
            value: stats.in_progress,
            color: 'bg-indigo-500',
        },
        { label: t('Done'), value: stats.done, color: 'bg-emerald-500' },
    ];

    const maxActivity = Math.max(
        1,
        ...weeklyActivity.map((day) => day.completed),
    );

    return (
        <>
            <Head title={t('Dashboard')} />

            <main className="min-h-full bg-[#f7f8fc] px-4 py-7 text-slate-900 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-[1440px] space-y-7">
                    <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                        <div>
                            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3 py-1 text-xs font-medium text-indigo-700 shadow-sm shadow-indigo-950/[0.03]">
                                <Sparkles className="size-3.5" />
                                {t('Your weekly overview')}
                            </div>
                            <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-[2rem]">
                                {t('Your work, in focus.')}
                            </h1>
                            <p className="mt-1.5 text-sm text-slate-500 sm:text-base">
                                {t(
                                    'A clear view of what matters across your tasks.',
                                )}
                            </p>
                        </div>

                        <div className="flex items-center gap-2">
                            <Link
                                href={tasksIndex()}
                                className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
                            >
                                <ListTodo className="size-4 text-slate-500" />
                                {t('All tasks')}
                            </Link>
                            <Link
                                href={createTask()}
                                className="inline-flex h-10 items-center gap-2 rounded-xl bg-indigo-600 px-4 text-sm font-medium text-white shadow-sm shadow-indigo-600/20 transition hover:bg-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:outline-none"
                            >
                                <Plus className="size-4" />
                                {t('New task')}
                            </Link>
                        </div>
                    </section>

                    <section
                        aria-label={t('Task summary')}
                        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
                    >
                        {metrics.map((metric) => {
                            const Icon = metric.icon;

                            return (
                                <article
                                    key={metric.label}
                                    className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-950/[0.025]"
                                >
                                    <div className="flex items-start justify-between">
                                        <span className="text-sm font-medium text-slate-500">
                                            {metric.label}
                                        </span>
                                        <span
                                            className={`flex size-9 items-center justify-center rounded-xl ${metric.iconStyle}`}
                                        >
                                            <Icon className="size-[18px]" />
                                        </span>
                                    </div>
                                    <div className="mt-4 flex items-end justify-between gap-2">
                                        <span className="text-3xl font-semibold tracking-tight text-slate-950">
                                            {String(metric.value).padStart(
                                                2,
                                                '0',
                                            )}
                                        </span>
                                        <span
                                            className={`mb-1 text-xs font-medium ${metric.label === t('Overdue') && metric.value > 0 ? 'text-rose-600' : 'text-slate-400'}`}
                                        >
                                            {metric.note}
                                        </span>
                                    </div>
                                </article>
                            );
                        })}
                    </section>

                    <section className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(320px,0.85fr)]">
                        <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-950/[0.025]">
                            <div className="flex flex-col gap-4 border-b border-slate-100 px-5 py-5 sm:px-6">
                                <div className="flex items-center justify-between gap-4">
                                    <div>
                                        <h2 className="text-base font-semibold text-slate-900">
                                            {t('My tasks')}
                                        </h2>
                                        <p className="mt-1 text-sm text-slate-500">
                                            {t(
                                                'Your next five tasks, ordered by due date.',
                                            )}
                                        </p>
                                    </div>
                                    <Link
                                        href={tasksIndex()}
                                        className="hidden items-center gap-1 text-xs font-semibold text-indigo-600 transition hover:text-indigo-700 sm:inline-flex"
                                    >
                                        {t('View all')}
                                        <ArrowRight className="size-3.5" />
                                    </Link>
                                </div>

                                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                    <div className="flex flex-wrap items-center gap-1">
                                        {(
                                            [
                                                ['all', t('All')],
                                                [
                                                    'in_progress',
                                                    t('In progress'),
                                                ],
                                                ['todo', t('To do')],
                                                ['done', t('Done')],
                                            ] as const
                                        ).map(([value, label]) => (
                                            <button
                                                key={value}
                                                type="button"
                                                onClick={() => setFilter(value)}
                                                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                                                    filter === value
                                                        ? 'bg-indigo-50 text-indigo-700'
                                                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                                                }`}
                                            >
                                                {label}
                                            </button>
                                        ))}
                                    </div>
                                    <label className="flex h-9 min-w-0 items-center gap-2 rounded-lg border border-slate-200 px-3 text-slate-400 focus-within:border-indigo-300 focus-within:ring-2 focus-within:ring-indigo-100 sm:w-48">
                                        <Search className="size-4 shrink-0" />
                                        <input
                                            type="search"
                                            value={query}
                                            onChange={(event) =>
                                                setQuery(event.target.value)
                                            }
                                            placeholder={t('Search tasks')}
                                            className="w-full bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400"
                                            aria-label={t('Search tasks')}
                                        />
                                    </label>
                                </div>
                            </div>

                            <div className="divide-y divide-slate-100">
                                {filteredTasks.map((task) => (
                                    <article
                                        key={task.id}
                                        className="flex items-start gap-3 px-5 py-4 transition hover:bg-slate-50/70 sm:items-center sm:px-6"
                                    >
                                        <Form
                                            {...TaskController.toggle.form(
                                                task.id,
                                            )}
                                            options={{ preserveScroll: true }}
                                            className="mt-0.5 sm:mt-0"
                                        >
                                            <button
                                                type="submit"
                                                aria-label={
                                                    task.status === 'done'
                                                        ? t('Reopen {title}', {
                                                              title: task.title,
                                                          })
                                                        : t(
                                                              'Complete {title}',
                                                              {
                                                                  title: task.title,
                                                              },
                                                          )
                                                }
                                                className={`flex size-[18px] shrink-0 items-center justify-center rounded-full border transition ${
                                                    task.status === 'done'
                                                        ? 'border-emerald-500 bg-emerald-500 text-white'
                                                        : 'border-slate-300 text-transparent hover:border-indigo-400'
                                                }`}
                                            >
                                                <Check className="size-3" />
                                            </button>
                                        </Form>
                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                                <h3
                                                    className={`text-sm font-medium ${
                                                        task.status === 'done'
                                                            ? 'text-slate-400 line-through'
                                                            : 'text-slate-800'
                                                    }`}
                                                >
                                                    {task.title}
                                                </h3>
                                                <span
                                                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ring-1 ring-inset ${priorityStyle(task.priority)}`}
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
                                            <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                                                <span>
                                                    {task.description ||
                                                        t('No description')}
                                                </span>
                                                <span aria-hidden="true">
                                                    ·
                                                </span>
                                                <span className="inline-flex items-center gap-1">
                                                    <CalendarDays className="size-3" />
                                                    {formatDueDate(
                                                        task.due_date,
                                                        locale,
                                                    )}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="hidden items-center gap-2 sm:flex">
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
                                            <Link
                                                href={TaskController.edit.url(
                                                    task.id,
                                                )}
                                                className="text-xs font-medium text-slate-400 transition hover:text-indigo-600"
                                            >
                                                {t('Edit')}
                                            </Link>
                                        </div>
                                    </article>
                                ))}

                                {filteredTasks.length === 0 && (
                                    <div className="px-6 py-12 text-center">
                                        <ListTodo className="mx-auto size-8 text-slate-300" />
                                        <p className="mt-3 text-sm font-medium text-slate-700">
                                            {tasks.length === 0
                                                ? t('No tasks yet')
                                                : t('No tasks found')}
                                        </p>
                                        <p className="mt-1 text-xs text-slate-400">
                                            {tasks.length === 0
                                                ? t(
                                                      'Create a task to get your plan started.',
                                                  )
                                                : t(
                                                      'Try a different filter or search term.',
                                                  )}
                                        </p>
                                        {tasks.length === 0 && (
                                            <Link
                                                href={createTask()}
                                                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                                            >
                                                <Plus className="size-3.5" />
                                                {t('Create a task')}
                                            </Link>
                                        )}
                                    </div>
                                )}
                            </div>

                            <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3.5 sm:px-6">
                                <span className="text-xs text-slate-400">
                                    {tasks.length}{' '}
                                    {t(
                                        tasks.length === 1
                                            ? 'recent task'
                                            : 'recent tasks',
                                    )}
                                </span>
                                <Link
                                    href={tasksIndex()}
                                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 transition hover:text-indigo-700 sm:hidden"
                                >
                                    {t('View all tasks')}
                                    <ArrowRight className="size-3.5" />
                                </Link>
                            </div>
                        </div>

                        <div className="space-y-5">
                            <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-950/[0.025] sm:p-6">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <h2 className="text-base font-semibold text-slate-900">
                                            {t('Weekly activity')}
                                        </h2>
                                        <p className="mt-1 text-sm text-slate-500">
                                            {t('Completed tasks by day')}
                                        </p>
                                    </div>
                                    <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                                        <Target className="size-[18px]" />
                                    </span>
                                </div>

                                <div className="mt-5 flex items-end justify-between gap-2">
                                    {weeklyActivity.map((day) => (
                                        <div
                                            key={day.date}
                                            className="flex flex-1 flex-col items-center gap-2"
                                        >
                                            <div
                                                className="flex h-24 w-full items-end justify-center"
                                                title={t(
                                                    '{count} completed on {day}',
                                                    {
                                                        count: day.completed,
                                                        day: new Intl.DateTimeFormat(
                                                            locale,
                                                            { weekday: 'long' },
                                                        ).format(
                                                            new Date(
                                                                `${day.date}T12:00:00`,
                                                            ),
                                                        ),
                                                    },
                                                )}
                                            >
                                                <div
                                                    className={`w-full max-w-8 rounded-t-md transition-all ${
                                                        day.isToday
                                                            ? 'bg-indigo-500 shadow-sm shadow-indigo-500/20'
                                                            : 'bg-indigo-100'
                                                    }`}
                                                    style={{
                                                        height: `${Math.max(8, (day.completed / maxActivity) * 100)}%`,
                                                    }}
                                                />
                                            </div>
                                            <span
                                                className={`text-[11px] ${
                                                    day.isToday
                                                        ? 'font-semibold text-indigo-600'
                                                        : 'text-slate-400'
                                                }`}
                                            >
                                                {new Intl.DateTimeFormat(
                                                    locale,
                                                    { weekday: 'narrow' },
                                                ).format(
                                                    new Date(
                                                        `${day.date}T12:00:00`,
                                                    ),
                                                )}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-5 flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-3">
                                    <div className="flex items-center gap-2.5">
                                        <span className="flex size-8 items-center justify-center rounded-lg bg-white text-indigo-600 shadow-sm">
                                            <Check className="size-4" />
                                        </span>
                                        <div>
                                            <p className="text-xs font-semibold text-slate-700">
                                                {t('Completed this week')}
                                            </p>
                                            <p className="mt-0.5 text-[11px] text-slate-400">
                                                {t('Keep your momentum going')}
                                            </p>
                                        </div>
                                    </div>
                                    <span className="text-sm font-semibold text-slate-800">
                                        {stats.completed_this_week}
                                    </span>
                                </div>
                            </article>

                            <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-950/[0.025] sm:p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h2 className="text-base font-semibold text-slate-900">
                                            {t('Task breakdown')}
                                        </h2>
                                        <p className="mt-1 text-sm text-slate-500">
                                            {t(
                                                'Progress across your task list',
                                            )}
                                        </p>
                                    </div>
                                    <Link
                                        href={tasksIndex()}
                                        aria-label={t('Manage all tasks')}
                                        className="flex size-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                                    >
                                        <ArrowRight className="size-4" />
                                    </Link>
                                </div>

                                <div className="mt-5 flex h-2 overflow-hidden rounded-full bg-slate-100">
                                    {statusItems.map((item) => (
                                        <div
                                            key={item.label}
                                            className={`${item.color} transition-all`}
                                            style={{
                                                width: `${stats.total === 0 ? 0 : (item.value / stats.total) * 100}%`,
                                            }}
                                        />
                                    ))}
                                </div>

                                <div className="mt-5 space-y-3">
                                    {statusItems.map((item) => (
                                        <div
                                            key={item.label}
                                            className="flex items-center justify-between"
                                        >
                                            <div className="flex items-center gap-2.5">
                                                <span
                                                    className={`size-2 rounded-full ${item.color}`}
                                                />
                                                <span className="text-xs font-medium text-slate-600">
                                                    {item.label}
                                                </span>
                                            </div>
                                            <span className="text-xs font-semibold text-slate-800">
                                                {item.value}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <Link
                                    href={createTask()}
                                    className="mt-5 flex h-10 items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 text-xs font-semibold text-slate-500 transition hover:border-indigo-300 hover:bg-indigo-50/50 hover:text-indigo-600"
                                >
                                    <Plus className="size-3.5" />
                                    {t('Add a task')}
                                </Link>
                            </article>
                        </div>
                    </section>
                </div>
            </main>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
