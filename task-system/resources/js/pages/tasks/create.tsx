import TaskForm from '@/components/tasks/task-form';
import { create, index } from '@/routes/tasks';

export default function CreateTask() {
    return <TaskForm />;
}

CreateTask.layout = {
    breadcrumbs: [
        { title: 'Tasks', href: index() },
        { title: 'New task', href: create() },
    ],
};
