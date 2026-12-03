'use client';

import { PostPreviewPageLayout } from '@/components/layouts/page-layout';
import { PostPreview } from '@/components/pages/post-preview';
import { PAGES } from '@/utils/constants';

function AiPostPreviewPage() {
  return (
    <PostPreviewPageLayout>
      <PostPreview page={PAGES.AI} />
    </PostPreviewPageLayout>
  );
}

export default AiPostPreviewPage;
