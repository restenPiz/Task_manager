import TaskForm, { type TaskFormData } from '@/components/tasks/task-form';
import { index } from '@/routes/tasks';

export default function EditTask({ task }: { task: TaskFormData }) {
    return <TaskForm task={task} />;
}

EditTask.layout = {
    breadcrumbs: [
        { title: 'Tasks', href: index() },
        { title: 'Edit task', href: index() },
    ],
};
