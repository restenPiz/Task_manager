import { Head } from '@inertiajs/react';
import {
    ArrowDownRight,
    ArrowRight,
    ArrowUpRight,
    CalendarDays,
    Check,
    Circle,
    Clock3,
    Command,
    Filter,
    LayoutGrid,
    ListTodo,
    MoreHorizontal,
    Plus,
    Search,
    Sparkles,
    Target,
    TrendingUp,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { dashboard } from '@/routes';

type Task = {
    id: number;
    title: string;
    project: string;
    due: string;
    priority: 'High' | 'Medium' | 'Low';
    status: 'In progress' | 'To do' | 'Done';
    initials: string;
    color: string;
};

const initialTasks: Task[] = [
    {
        id: 1,
        title: 'Review the new onboarding flow',
        project: 'Website redesign',
        due: 'Today',
        priority: 'High',
        status: 'In progress',
        initials: 'AM',
        color: 'bg-violet-100 text-violet-700',
    },
    {
        id: 2,
        title: 'Prepare launch campaign assets',
        project: 'Product launch',
        due: 'Today',
        priority: 'High',
        status: 'To do',
        initials: 'JL',
        color: 'bg-amber-100 text-amber-700',
    },
    {
        id: 3,
        title: 'Share feedback on dashboard concepts',
        project: 'Website redesign',
        due: 'Tomorrow',
        priority: 'Medium',
        status: 'In progress',
        initials: 'SK',
        color: 'bg-sky-100 text-sky-700',
    },
    {
        id: 4,
        title: 'Update the component documentation',
        project: 'Design system',
        due: 'Friday',
        priority: 'Low',
        status: 'To do',
        initials: 'AM',
        color: 'bg-violet-100 text-violet-700',
    },
];

const metrics = [
    {
        label: 'Completed this week',
        value: '12',
        change: '+18%',
        note: 'vs. last week',
        icon: Check,
        iconStyle: 'bg-emerald-50 text-emerald-600',
        positive: true,
    },
    {
        label: 'Tasks in progress',
        value: '08',
        change: '3 projects',
        note: 'currently active',
        icon: ListTodo,
        iconStyle: 'bg-indigo-50 text-indigo-600',
    },
    {
        label: 'Due this week',
        value: '05',
        change: '2 due today',
        note: 'keep an eye on these',
        icon: CalendarDays,
        iconStyle: 'bg-amber-50 text-amber-600',
    },
    {
        label: 'Focus time',
        value: '14h',
        change: '+2h 30m',
        note: 'vs. last week',
        icon: Clock3,
        iconStyle: 'bg-sky-50 text-sky-600',
        positive: true,
    },
];

const projects = [
    {
        name: 'Website redesign',
        detail: '12 of 18 tasks',
        progress: 68,
        color: 'bg-indigo-500',
        iconStyle: 'bg-indigo-50 text-indigo-600',
        initials: ['AM', 'SK', 'JL'],
    },
    {
        name: 'Product launch',
        detail: '8 of 14 tasks',
        progress: 54,
        color: 'bg-emerald-500',
        iconStyle: 'bg-emerald-50 text-emerald-600',
        initials: ['JL', 'RK'],
    },
    {
        name: 'Design system',
        detail: '6 of 10 tasks',
        progress: 60,
        color: 'bg-amber-500',
        iconStyle: 'bg-amber-50 text-amber-600',
        initials: ['SK', 'AM'],
    },
];

const week = [
    { day: 'M', height: 'h-10', active: false },
    { day: 'T', height: 'h-16', active: false },
    { day: 'W', height: 'h-12', active: false },
    { day: 'T', height: 'h-20', active: true },
    { day: 'F', height: 'h-14', active: false },
    { day: 'S', height: 'h-7', active: false },
    { day: 'S', height: 'h-5', active: false },
];

type TaskFilter = 'All tasks' | 'In progress' | 'To do' | 'Done';

function priorityStyle(priority: Task['priority']) {
    switch (priority) {
        case 'High':
            return 'bg-rose-50 text-rose-700 ring-rose-600/10';
        case 'Medium':
            return 'bg-amber-50 text-amber-700 ring-amber-600/10';
        case 'Low':
            return 'bg-slate-100 text-slate-600 ring-slate-500/10';
    }
}

export default function Dashboard() {
    const [tasks, setTasks] = useState(initialTasks);
    const [filter, setFilter] = useState<TaskFilter>('All tasks');
    const [query, setQuery] = useState('');

    const filteredTasks = useMemo(() => {
        const searchTerm = query.trim().toLowerCase();

        return tasks.filter((task) => {
            const matchesFilter =
                filter === 'All tasks' || task.status === filter;
            const matchesSearch =
                searchTerm.length === 0 ||
                `${task.title} ${task.project}`.toLowerCase().includes(searchTerm);

            return matchesFilter && matchesSearch;
        });
    }, [filter, query, tasks]);

    function toggleTask(id: number) {
        setTasks((currentTasks) =>
            currentTasks.map((task) =>
                task.id === id
                    ? {
                          ...task,
                          status: task.status === 'Done' ? 'To do' : 'Done',
                      }
                    : task,
            ),
        );
    }

    return (
        <>
            <Head title="Dashboard" />

            <main className="min-h-full bg-[#f7f8fc] px-4 py-7 text-slate-900 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-[1440px] space-y-7">
                    <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                        <div>
                            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3 py-1 text-xs font-medium text-indigo-700 shadow-sm shadow-indigo-950/[0.03]">
                                <Sparkles className="size-3.5" />
                                Your weekly overview
                            </div>
                            <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-[2rem]">
                                Your work, in focus.
                            </h1>
                            <p className="mt-1.5 text-sm text-slate-500 sm:text-base">
                                A clear view of what matters across your projects.
                            </p>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
                            >
                                <CalendarDays className="size-4 text-slate-500" />
                                This week
                            </button>
                            <button
                                type="button"
                                className="inline-flex h-10 items-center gap-2 rounded-xl bg-indigo-600 px-4 text-sm font-medium text-white shadow-sm shadow-indigo-600/20 transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                            >
                                <Plus className="size-4" />
                                New task
                            </button>
                        </div>
                    </section>

                    <section
                        aria-label="Weekly task summary"
                        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
                    >
                        {metrics.map((metric) => {
                            const Icon = metric.icon;
                            const ChangeIcon = metric.positive
                                ? ArrowUpRight
                                : ArrowDownRight;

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
                                            {metric.value}
                                        </span>
                                        <span
                                            className={`mb-1 inline-flex items-center gap-1 text-xs font-semibold ${metric.positive ? 'text-emerald-600' : 'text-slate-600'}`}
                                        >
                                            {metric.positive && (
                                                <ChangeIcon className="size-3.5" />
                                            )}
                                            {metric.change}
                                        </span>
                                    </div>
                                    <p className="mt-1 text-xs text-slate-400">
                                        {metric.note}
                                    </p>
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
                                            My tasks
                                        </h2>
                                        <p className="mt-1 text-sm text-slate-500">
                                            Stay on top of your priorities.
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        aria-label="More task options"
                                        className="flex size-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                                    >
                                        <MoreHorizontal className="size-5" />
                                    </button>
                                </div>

                                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                    <div className="flex flex-wrap items-center gap-1">
                                        {(
                                            [
                                                'All tasks',
                                                'In progress',
                                                'To do',
                                                'Done',
                                            ] as const
                                        ).map((tab) => (
                                            <button
                                                key={tab}
                                                type="button"
                                                onClick={() => setFilter(tab)}
                                                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                                                    filter === tab
                                                        ? 'bg-indigo-50 text-indigo-700'
                                                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                                                }`}
                                            >
                                                {tab}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <label className="flex h-9 min-w-0 items-center gap-2 rounded-lg border border-slate-200 px-3 text-slate-400 focus-within:border-indigo-300 focus-within:ring-2 focus-within:ring-indigo-100 sm:w-48">
                                            <Search className="size-4 shrink-0" />
                                            <input
                                                type="search"
                                                value={query}
                                                onChange={(event) =>
                                                    setQuery(event.target.value)
                                                }
                                                placeholder="Search tasks"
                                                className="w-full bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400"
                                                aria-label="Search tasks"
                                            />
                                        </label>
                                        <button
                                            type="button"
                                            aria-label="Filter tasks"
                                            className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-50"
                                        >
                                            <Filter className="size-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="divide-y divide-slate-100">
                                {filteredTasks.map((task) => (
                                    <article
                                        key={task.id}
                                        className="flex items-start gap-3 px-5 py-4 transition hover:bg-slate-50/70 sm:items-center sm:px-6"
                                    >
                                        <button
                                            type="button"
                                            onClick={() => toggleTask(task.id)}
                                            aria-label={
                                                task.status === 'Done'
                                                    ? `Mark ${task.title} as not done`
                                                    : `Mark ${task.title} as done`
                                            }
                                            className={`mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-full border transition sm:mt-0 ${
                                                task.status === 'Done'
                                                    ? 'border-emerald-500 bg-emerald-500 text-white'
                                                    : 'border-slate-300 text-transparent hover:border-indigo-400'
                                            }`}
                                        >
                                            <Check className="size-3" />
                                        </button>
                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                                <h3
                                                    className={`text-sm font-medium ${
                                                        task.status === 'Done'
                                                            ? 'text-slate-400 line-through'
                                                            : 'text-slate-800'
                                                    }`}
                                                >
                                                    {task.title}
                                                </h3>
                                                <span
                                                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ring-inset ${priorityStyle(task.priority)}`}
                                                >
                                                    {task.priority}
                                                </span>
                                            </div>
                                            <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                                                <span>{task.project}</span>
                                                <span aria-hidden="true">·</span>
                                                <span
                                                    className={`inline-flex items-center gap-1 ${
                                                        task.due === 'Today'
                                                            ? 'font-medium text-rose-500'
                                                            : ''
                                                    }`}
                                                >
                                                    <CalendarDays className="size-3" />
                                                    {task.due}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="hidden items-center gap-2 sm:flex">
                                            <span
                                                className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                                                    task.status === 'Done'
                                                        ? 'bg-emerald-50 text-emerald-700'
                                                        : task.status === 'In progress'
                                                          ? 'bg-indigo-50 text-indigo-700'
                                                          : 'bg-slate-100 text-slate-600'
                                                }`}
                                            >
                                                {task.status}
                                            </span>
                                            <span
                                                className={`flex size-7 items-center justify-center rounded-full text-[10px] font-semibold ring-2 ring-white ${task.color}`}
                                                aria-label={`Assigned to ${task.initials}`}
                                            >
                                                {task.initials}
                                            </span>
                                        </div>
                                    </article>
                                ))}
                                {filteredTasks.length === 0 && (
                                    <div className="px-6 py-12 text-center">
                                        <Circle className="mx-auto size-8 text-slate-300" />
                                        <p className="mt-3 text-sm font-medium text-slate-700">
                                            No tasks found
                                        </p>
                                        <p className="mt-1 text-xs text-slate-400">
                                            Try another filter or search term.
                                        </p>
                                    </div>
                                )}
                            </div>

                            <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3.5 sm:px-6">
                                <span className="text-xs text-slate-400">
                                    Showing {filteredTasks.length} of {tasks.length}{' '}
                                    tasks
                                </span>
                                <button
                                    type="button"
                                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 transition hover:text-indigo-700"
                                >
                                    View all tasks
                                    <ArrowRight className="size-3.5" />
                                </button>
                            </div>
                        </div>

                        <div className="space-y-5">
                            <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-950/[0.025] sm:p-6">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <h2 className="text-base font-semibold text-slate-900">
                                            Weekly activity
                                        </h2>
                                        <p className="mt-1 text-sm text-slate-500">
                                            Tasks completed each day
                                        </p>
                                    </div>
                                    <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                                        <TrendingUp className="size-[18px]" />
                                    </span>
                                </div>

                                <div className="mt-5 flex items-end justify-between gap-2">
                                    {week.map((day, index) => (
                                        <div
                                            key={`${day.day}-${index}`}
                                            className="flex flex-1 flex-col items-center gap-2"
                                        >
                                            <div className="flex h-24 w-full items-end justify-center">
                                                <div
                                                    className={`w-full max-w-8 rounded-t-md ${
                                                        day.active
                                                            ? 'bg-indigo-500 shadow-sm shadow-indigo-500/20'
                                                            : 'bg-indigo-100'
                                                    } ${day.height}`}
                                                />
                                            </div>
                                            <span
                                                className={`text-[11px] ${
                                                    day.active
                                                        ? 'font-semibold text-indigo-600'
                                                        : 'text-slate-400'
                                                }`}
                                            >
                                                {day.day}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-5 flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-3">
                                    <div className="flex items-center gap-2.5">
                                        <span className="flex size-8 items-center justify-center rounded-lg bg-white text-indigo-600 shadow-sm">
                                            <Target className="size-4" />
                                        </span>
                                        <div>
                                            <p className="text-xs font-semibold text-slate-700">
                                                Weekly goal
                                            </p>
                                            <p className="mt-0.5 text-[11px] text-slate-400">
                                                12 of 15 tasks
                                            </p>
                                        </div>
                                    </div>
                                    <span className="text-sm font-semibold text-slate-800">
                                        80%
                                    </span>
                                </div>
                            </article>

                            <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-950/[0.025] sm:p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h2 className="text-base font-semibold text-slate-900">
                                            Projects
                                        </h2>
                                        <p className="mt-1 text-sm text-slate-500">
                                            Progress across your workspace
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        aria-label="View all projects"
                                        className="flex size-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                                    >
                                        <ArrowRight className="size-4" />
                                    </button>
                                </div>

                                <div className="mt-5 space-y-5">
                                    {projects.map((project) => (
                                        <div key={project.name}>
                                            <div className="flex items-center justify-between gap-3">
                                                <div className="flex min-w-0 items-center gap-2.5">
                                                    <span
                                                        className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${project.iconStyle}`}
                                                    >
                                                        <LayoutGrid className="size-4" />
                                                    </span>
                                                    <div className="min-w-0">
                                                        <p className="truncate text-xs font-semibold text-slate-800">
                                                            {project.name}
                                                        </p>
                                                        <p className="mt-0.5 text-[11px] text-slate-400">
                                                            {project.detail}
                                                        </p>
                                                    </div>
                                                </div>
                                                <span className="text-xs font-semibold text-slate-600">
                                                    {project.progress}%
                                                </span>
                                            </div>
                                            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                                                <div
                                                    className={`h-full rounded-full ${project.color}`}
                                                    style={{
                                                        width: `${project.progress}%`,
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                                    <div className="flex -space-x-2">
                                        {['AM', 'SK', 'JL'].map((initials, index) => (
                                            <span
                                                key={initials}
                                                className={`flex size-7 items-center justify-center rounded-full border-2 border-white text-[9px] font-semibold ${
                                                    index === 0
                                                        ? 'bg-violet-100 text-violet-700'
                                                        : index === 1
                                                          ? 'bg-sky-100 text-sky-700'
                                                          : 'bg-amber-100 text-amber-700'
                                                }`}
                                            >
                                                {initials}
                                            </span>
                                        ))}
                                    </div>
                                    <span className="text-[11px] text-slate-400">
                                        Team activity is looking good
                                    </span>
                                </div>
                            </article>
                        </div>
                    </section>

                    <footer className="flex items-center justify-center gap-1.5 pb-2 text-[11px] text-slate-400">
                        <Command className="size-3" />
                        <span>Small steps add up. You’re making great progress.</span>
                    </footer>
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
