import React from 'react';

// Icons
import * as Tb from 'react-icons/tb';

// Components
import { HyperLink } from 'design/components';

// Context
import { useKineticLightContext } from 'kinetic-light/context';

const Generated: React.FunctionComponent = () => {
  const { clear, generated, toPath } = useKineticLightContext();

  if (!generated) {
    return null;
  }

  return (
    <HyperLink
      after={<Tb.TbArrowRight aria-hidden className='kicl-rtl-mirror' />}
      before={<Tb.TbMusic aria-hidden />}
      className='kicl-inline-size-full'
      frames='max-content--auto--max-content'
      justifyContent='stretch'
      lookLikeButton
      onClick={clear}
      to={toPath({ id: generated.id })}
      variant='secondary'
    >
      <span className='kicl-text-truncate' title={generated.title}>
        {generated.title}
      </span>
    </HyperLink>
  );
};

export { Generated };
