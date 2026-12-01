import { redirect } from 'next/navigation';
import { sitePath } from '../../lib/site-path';

export default function WorkRedirect() {
  redirect(sitePath('/projects/'));
}
