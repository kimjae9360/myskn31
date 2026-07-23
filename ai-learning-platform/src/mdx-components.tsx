import type { MDXComponents } from 'mdx/types';
import { InteractiveEditor } from '@/components/interactive-editor';
import { QuizModule } from '@/components/quiz-module';
import { SummaryBox } from '@/components/summary-box';
import { Accordion } from '@/components/accordion';
import { PythonPlayground } from '@/components/python-playground';
import { PlaygroundDrawer } from '@/components/playground-drawer';
import { CustomPre } from '@/components/custom-pre';

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    InteractiveEditor,
    QuizModule,
    SummaryBox,
    Accordion,
    PythonPlayground,
    PlaygroundDrawer,
    pre: CustomPre,
    ...components,
  };
}
