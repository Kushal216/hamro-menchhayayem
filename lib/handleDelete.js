import createLog from '@/lib/createLog';
import toast from 'react-hot-toast';

export default async function handleDelete(route, id) {
  const confirm = window.confirm('Do you really want to delete this item?');

  if (confirm) {
    const res = await fetch(`/api/v1/${route}/${id}`, {
      method: 'DELETE',
    });

    if (!res.ok) {
      const { message } = await res.json();
      toast.error(message);
      throw new Error(message);
    } else {
      await createLog('delete', route, id);

      const result = await res.json();
      toast.success(result.message);
      if (result.cleanupWarning) toast.error(result.cleanupWarning);
      return true;
    }
  } else {
    toast.error('Deletion cancelled by the user.');
    return false;
  }
}
