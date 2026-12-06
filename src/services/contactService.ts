export interface SupportDraft {
  issue: string;
  message: string;
}

export class ContactService {
  static validate(draft: SupportDraft): string | null {
    if (!draft.message.trim()) return 'Tell us what is happening in the flock.';
    if (draft.message.trim().length < 10) return 'Add a little more detail so the veterinary desk can help.';
    return null;
  }

  static buildWhatsAppMessage(draft: SupportDraft): string {
    return [
      'Assalam-o-Alaikum Merlin Life Care.',
      `Support topic: ${draft.issue}`,
      draft.message.trim(),
    ].join('\n');
  }
}
