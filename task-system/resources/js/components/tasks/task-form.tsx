import { Form, Head, Link } from '@inertiajs/react';
import { ArrowLeft, CalendarDays, Check } from 'lucide-react';
import TaskController from '@/actions/App/Http/Controllers/TaskController';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { index as tasksIndex } from '@/routes/tasks';

export type TaskFormData = {
    id: number;
    title: string;
    description: string | null;
    status: 'todo' | 'in_progress' | 'done';
    priority: 'low' | 'medium' | 'high';
    due_date: string | null;
};

export default function TaskForm({ task }: { task?: TaskFormData }) {
    const editing = task !== undefined;

    return (
        <>
            <Head title={editing ? 'Edit task' : 'Create task'} />

            <main className="min-h-full bg-[#f7f8fc] px-4 py-7 text-slate-900 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-4xl">
                    <Link
                        href={tasksIndex()}
                        className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-indigo-600"
                    >
                        <ArrowLeft className="size-4" />
                        Back to all tasks
                    </Link>

                    <div className="mb-6">
                        <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
                            {editing ? 'Edit task' : 'Create a task'}
                        </h1>
                        <p className="mt-1.5 text-sm text-slate-500">
                            {editing
                                ? 'Update the details and keep your work moving.'
                                : 'Capture the details now. You can update them at any time.'}
                        </p>
                    </div>

                    <Form
                        {...(task
                            ? TaskController.update.form(task.id)
                            : TaskController.store.form())}
                        options={{ preserveScroll: true }}
                        className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-950/[0.025]"
                    >
                        {({ processing, errors }) => (
                            <>
                                <div className="grid gap-6 p-5 sm:p-7">
                                    <div className="grid gap-2">
                                        <Label
                                            htmlFor="title"
                                            className="text-sm font-medium text-slate-700"
                                        >
                                            Task name
                                        </Label>
                                        <Input
                                            id="title"
                                            name="title"
                                            defaultValue={task?.title ?? ''}
                                            required
                                            maxLength={180}
                                            autoFocus
                                            placeholder="e.g. Prepare the launch checklist"
                                            className="h-11 rounded-xl border-slate-200"
                                        />
                                        <InputError message={errors.title} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label
                                            htmlFor="description"
                                            className="text-sm font-medium text-slate-700"
                                        >
                                            Description
                                            <span className="ml-1 font-normal text-slate-400">
                                                (optional)
                                            </span>
                                        </Label>
                                        <textarea
                                            id="description"
                                            name="description"
                                            defaultValue={
                                                task?.description ?? ''
                                            }
                                            maxLength={10000}
                                            rows={5}
                                            placeholder="Add context, notes, or a definition of done..."
                                            className="w-full resize-y rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-800 transition outline-none placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                                        />
                                        <InputError
                                            message={errors.description}
                                        />
                                    </div>

                                    <div className="grid gap-5 sm:grid-cols-3">
                                        <div className="grid content-start gap-2">
                                            <Label
                                                htmlFor="priority"
                                                className="text-sm font-medium text-slate-700"
                                            >
                                                Priority
                                            </Label>
                                            <select
                                                id="priority"
                                                name="priority"
                                                defaultValue={
                                                    task?.priority ?? 'medium'
                                                }
                                                className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 transition outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                                            >
                                                <option value="low">Low</option>
                                                <option value="medium">
                                                    Medium
                                                </option>
                                                <option value="high">
                                                    High
                                                </option>
                                            </select>
                                            <InputError
                                                message={errors.priority}
                                            />
                                        </div>

                                        <div className="grid content-start gap-2">
                                            <Label
                                                htmlFor="status"
                                                className="text-sm font-medium text-slate-700"
                                            >
                                                Status
                                            </Label>
                                            <select
                                                id="status"
                                                name="status"
                                                defaultValue={
                                                    task?.status ?? 'todo'
                                                }
                                                className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 transition outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                                            >
                                                <option value="todo">
                                                    To do
                                                </option>
                                                <option value="in_progress">
                                                    In progress
                                                </option>
                                                <option value="done">
                                                    Done
                                                </option>
                                            </select>
                                            <InputError
                                                message={errors.status}
                                            />
                                        </div>

                                        <div className="grid content-start gap-2">
                                            <Label
                                                htmlFor="due_date"
                                                className="text-sm font-medium text-slate-700"
                                            >
                                                Due date
                                                <span className="ml-1 font-normal text-slate-400">
                                                    (optional)
                                                </span>
                                            </Label>
                                            <div className="relative">
                                                <Input
                                                    id="due_date"
                                                    type="date"
                                                    name="due_date"
                                                    defaultValue={
                                                        task?.due_date ?? ''
                                                    }
                                                    className="h-11 rounded-xl border-slate-200 pr-10"
                                                />
                                                <CalendarDays className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-400" />
                                            </div>
                                            <InputError
                                                message={errors.due_date}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:flex-row sm:justify-end sm:px-7">
                                    <Button
                                        asChild
                                        variant="outline"
                                        className="h-10 rounded-xl border-slate-200 bg-white px-5"
                                    >
                                        <Link href={tasksIndex()}>Cancel</Link>
                                    </Button>
                                    <Button
                                        type="submit"
                                        disabled={processing}
                                        className="h-10 rounded-xl bg-indigo-600 px-5 text-white hover:bg-indigo-700"
                                    >
                                        <Check className="size-4" />
                                        {processing
                                            ? 'Saving...'
                                            : editing
                                              ? 'Save changes'
                                              : 'Create task'}
                                    </Button>
                                </div>
                            </>
                        )}
                    </Form>
                </div>
            </main>
        </>
    );
}
