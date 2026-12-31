import React, { type PropsWithChildren } from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Animated, Layout } from 'design/components';

// Hooks
import { useInView, useResponsive } from 'design/hooks';

type Props = PropsWithChildren<{ title: string }>;

/** One part of an article: its title, then what it holds. */
const Section: React.FunctionComponent<Props> = ({ children, title }) => {
  const { inView, ref } = useInView<HTMLHeadingElement>({ once: true });
  const { prefersReducedMotion } = useResponsive();

  return (
    <Layout autoFlow='row' gap='normal'>
      <section className='kicl-padding-block-wider'>
        <Animated.Heading
          className={classNames(
            'kicl-scroll-shift-narrow',
            'kicl-text-wrap-balance'
          )}
          easing='ease-expo-out'
          hold
          in={inView || prefersReducedMotion}
          is='h3'
          lookLike='h1'
          property='slide-from-left'
          ref={ref}
          stagger={60}
        >
          {title}
        </Animated.Heading>
        {children}
      </section>
    </Layout>
  );
};

export { Section };
