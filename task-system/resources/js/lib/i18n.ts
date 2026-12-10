import { usePage } from '@inertiajs/react';

export type AppLocale = 'en' | 'pt-PT';

const portuguese: Record<string, string> = {
    Platform: 'Área de trabalho',
    Dashboard: 'Painel de controlo',
    'All tasks': 'Todas as tarefas',
    'New task': 'Nova tarefa',
    Settings: 'Definições',
    'Log out': 'Terminar sessão',
    Language: 'Idioma',
    English: 'Inglês',
    Portuguese: 'Português',
    'Switch to {language}': 'Mudar para {language}',
    'Your weekly overview': 'O seu resumo semanal',
    'Your work, in focus.': 'O seu trabalho, em foco.',
    'A clear view of what matters across your tasks.':
        'Uma visão clara do que é prioritário nas suas tarefas.',
    'Completed this week': 'Concluídas esta semana',
    'tasks completed': 'tarefas concluídas',
    'In progress': 'Em curso',
    'active tasks': 'tarefas ativas',
    'Due this week': 'Com prazo esta semana',
    'not yet completed': 'por concluir',
    Overdue: 'Atrasadas',
    'tasks need attention': 'tarefas precisam de atenção',
    'Task summary': 'Resumo das tarefas',
    'My tasks': 'As minhas tarefas',
    'Your next five tasks, ordered by due date.':
        'As próximas cinco tarefas, ordenadas por data limite.',
    'View all': 'Ver todas',
    All: 'Todas',
    'To do': 'Por fazer',
    Done: 'Concluída',
    'Search tasks': 'Pesquisar tarefas',
    'No due date': 'Sem data limite',
    Reopen: 'Reabrir',
    Complete: 'Concluir',
    Edit: 'Editar',
    'No description': 'Sem descrição',
    'No tasks yet': 'Ainda não existem tarefas',
    'Create a task to get your plan started.':
        'Crie uma tarefa para começar a planear.',
    Tasks: 'Tarefas',
    'No tasks found': 'Não foram encontradas tarefas',
    'Try a different filter or search term.':
        'Experimente outro filtro ou termo de pesquisa.',
    'Create a task': 'Criar tarefa',
    'Create task': 'Criar tarefa',
    'View all tasks': 'Ver todas as tarefas',
    'recent task': 'tarefa recente',
    'recent tasks': 'tarefas recentes',
    'Weekly activity': 'Atividade semanal',
    'Completed tasks by day': 'Tarefas concluídas por dia',
    'Keep your momentum going': 'Continue a manter o ritmo',
    'Task breakdown': 'Distribuição das tarefas',
    'Progress across your task list': 'Progresso da sua lista de tarefas',
    'Manage all tasks': 'Gerir todas as tarefas',
    'Add a task': 'Adicionar tarefa',
    Workspace: 'Área de trabalho',
    'Plan, prioritize, and keep every task moving.':
        'Planeie, defina prioridades e mantenha cada tarefa em andamento.',
    'Task list': 'Lista de tarefas',
    'Filter tasks by status': 'Filtrar tarefas por estado',
    'No matching tasks': 'Não existem tarefas correspondentes',
    'task in your workspace': 'tarefa na sua área de trabalho',
    'tasks in your workspace': 'tarefas na sua área de trabalho',
    'Filter by priority': 'Filtrar por prioridade',
    'All priorities': 'Todas as prioridades',
    'High priority': 'Prioridade alta',
    'Medium priority': 'Prioridade média',
    'Low priority': 'Prioridade baixa',
    Apply: 'Aplicar',
    Task: 'Tarefa',
    Priority: 'Prioridade',
    Status: 'Estado',
    'Due date': 'Data limite',
    Manage: 'Ações',
    High: 'Alta',
    Medium: 'Média',
    Low: 'Baixa',
    'No tasks match these filters':
        'Nenhuma tarefa corresponde a estes filtros',
    'Your task list is clear': 'A sua lista de tarefas está vazia',
    'Try adjusting your search or filters.':
        'Experimente alterar a pesquisa ou os filtros.',
    'Add your first task to make a plan and get started.':
        'Adicione a primeira tarefa para começar a planear.',
    'Clear filters': 'Limpar filtros',
    'Create your first task': 'Crie a sua primeira tarefa',
    'No tasks to show': 'Não existem tarefas para apresentar',
    'Showing {from}–{to} of {total} tasks':
        'A mostrar {from}–{to} de {total} tarefas',
    Previous: 'Anterior',
    'Page {current} of {last}': 'Página {current} de {last}',
    Next: 'Seguinte',
    'Profile settings': 'Definições do perfil',
    Profile: 'Perfil',
    'Update your name and email address':
        'Atualize o seu nome e endereço de e-mail',
    Name: 'Nome',
    'Full name': 'Nome completo',
    'Email address': 'Endereço de e-mail',
    'Your email address is unverified.':
        'O seu endereço de e-mail não está verificado.',
    'Click here to re-send the verification email.':
        'Clique aqui para reenviar o e-mail de verificação.',
    'A new verification link has been sent to your email address.':
        'Foi enviado um novo link de verificação para o seu endereço de e-mail.',
    Save: 'Guardar',
    'Security settings': 'Definições de segurança',
    Security: 'Segurança',
    'Update password': 'Atualizar palavra-passe',
    'Ensure your account is using a long, random password to stay secure':
        'Utilize uma palavra-passe longa e aleatória para manter a sua conta segura.',
    'Current password': 'Palavra-passe atual',
    'New password': 'Nova palavra-passe',
    'Confirm password': 'Confirmar palavra-passe',
    'Appearance settings': 'Definições de aparência',
    Appearance: 'Aparência',
    'Update the appearance settings for your account':
        'Atualize as definições de aparência da sua conta.',
    'Manage your profile and account settings':
        'Faça a gestão do seu perfil e das definições da conta.',
    'Delete account': 'Eliminar conta',
    'Delete your account and all of its resources':
        'Elimine a sua conta e todos os respetivos dados.',
    Warning: 'Aviso',
    'Please proceed with caution, this cannot be undone.':
        'Proceda com cuidado; esta ação não pode ser anulada.',
    'Are you sure you want to delete your account?':
        'Tem a certeza de que pretende eliminar a sua conta?',
    'Once your account is deleted, all of its resources and data will also be permanently deleted. Please enter your password to confirm you would like to permanently delete your account.':
        'Depois de eliminar a sua conta, todos os dados associados serão também eliminados permanentemente. Introduza a sua palavra-passe para confirmar.',
    Password: 'Palavra-passe',
    'Edit task': 'Editar tarefa',
    'Back to all tasks': 'Voltar a todas as tarefas',
    'Update the details and keep your work moving.':
        'Atualize os detalhes e continue o seu trabalho.',
    'Capture the details now. You can update them at any time.':
        'Registe os detalhes. Pode atualizá-los quando quiser.',
    'Task name': 'Nome da tarefa',
    'e.g. Prepare the launch checklist':
        'ex.: Preparar a lista de verificação do lançamento',
    Description: 'Descrição',
    '(optional)': '(opcional)',
    'Add context, notes, or a definition of done...':
        'Adicione contexto, notas ou critérios de conclusão...',
    'Save changes': 'Guardar alterações',
    'Saving...': 'A guardar...',
    Cancel: 'Cancelar',
    'Delete "{title}"? This cannot be undone.':
        'Eliminar "{title}"? Esta ação não pode ser anulada.',
    'Complete {title}': 'Concluir {title}',
    'Reopen {title}': 'Reabrir {title}',
    'Edit {title}': 'Editar {title}',
    'Delete {title}': 'Eliminar {title}',
    '{count} completed on {day}': '{count} concluídas em {day}',
    Light: 'Claro',
    Dark: 'Escuro',
    System: 'Sistema',
    'No passkeys yet': 'Ainda não existem chaves de acesso',
    'Add a passkey to sign in without a password':
        'Adicione uma chave de acesso para iniciar sessão sem palavra-passe.',
    Passkeys: 'Chaves de acesso',
    'Manage your passkeys for passwordless sign-in':
        'Faça a gestão das chaves de acesso para iniciar sessão sem palavra-passe.',
    'Two-factor authentication': 'Autenticação de dois fatores',
    'Manage your two-factor authentication settings':
        'Faça a gestão das definições de autenticação de dois fatores.',
    'You will be prompted for a secure, random pin during login, which you can retrieve from the TOTP-supported application on your phone.':
        'Durante o início de sessão, ser-lhe-á pedido um código seguro e aleatório, disponível na aplicação TOTP do seu telemóvel.',
    'Disable 2FA': 'Desativar autenticação de dois fatores',
    'When you enable two-factor authentication, you will be prompted for a secure pin during login. This pin can be retrieved from a TOTP-supported application on your phone.':
        'Ao ativar a autenticação de dois fatores, ser-lhe-á pedido um código seguro durante o início de sessão. Pode obtê-lo numa aplicação TOTP no seu telemóvel.',
    'Continue setup': 'Continuar configuração',
    'Enable 2FA': 'Ativar autenticação de dois fatores',
    '2FA recovery codes':
        'Códigos de recuperação da autenticação de dois fatores',
    'Recovery codes let you regain access if you lose your 2FA device. Store them in a secure password manager.':
        'Os códigos de recuperação permitem voltar a aceder à conta se perder o dispositivo de autenticação. Guarde-os num gestor de palavras-passe seguro.',
    'Hide recovery codes': 'Ocultar códigos de recuperação',
    'View recovery codes': 'Ver códigos de recuperação',
    'Regenerate codes': 'Gerar novos códigos',
    'Recovery codes': 'Códigos de recuperação',
    'Loading recovery codes': 'A carregar códigos de recuperação',
    'Each recovery code can be used once to access your account and will be removed after use. If you need more, click':
        'Cada código de recuperação só pode ser utilizado uma vez e será removido após a utilização. Se precisar de mais, clique em',
    'Two-factor authentication enabled': 'Autenticação de dois fatores ativada',
    'Two-factor authentication is now enabled. Scan the QR code or enter the setup key in your authenticator app.':
        'A autenticação de dois fatores está ativada. Leia o código QR ou introduza a chave de configuração na aplicação de autenticação.',
    Close: 'Fechar',
    'Verify authentication code': 'Verificar código de autenticação',
    'Enter the 6-digit code from your authenticator app':
        'Introduza o código de 6 dígitos da aplicação de autenticação.',
    Continue: 'Continuar',
    'Enable two-factor authentication': 'Ativar autenticação de dois fatores',
    'To finish enabling two-factor authentication, scan the QR code or enter the setup key in your authenticator app':
        'Para concluir a ativação da autenticação de dois fatores, leia o código QR ou introduza a chave de configuração na aplicação de autenticação.',
    'or, enter the code manually': 'ou introduza o código manualmente',
    Back: 'Voltar',
    Confirm: 'Confirmar',
};

export function useTranslation() {
    const locale = usePage().props.locale as AppLocale;

    function t(text: string, values?: Record<string, string | number>): string {
        let translated = locale === 'pt-PT' ? (portuguese[text] ?? text) : text;

        if (values) {
            translated = translated.replace(
                /\{(\w+)\}/g,
                (match, key: string) =>
                    key in values ? String(values[key]) : match,
            );
        }

        return translated;
    }

    return { locale, t };
}
