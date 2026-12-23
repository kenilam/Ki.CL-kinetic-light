import React, { useEffect } from 'react';

// Components
import { Form, Layout } from 'design/components';

// Routes
import { useNavigate } from 'design/router';

// Partials
import { Cooling } from './cooling';
import { Field } from './field';
import { Status } from './status';
import { Submit } from './submit';

// Context
import { useKineticLightContext } from 'kinetic-light/context';

const Generate: React.FunctionComponent = () => {
  const { busy, clear, cooling, form, generated, spent, submit, toPath } =
    useKineticLightContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (!generated) {
      return;
    }

    navigate(toPath({ id: generated.id }));
    clear();
  }, [clear, generated, navigate, toPath]);

  if (spent && !busy) {
    return null;
  }

  return (
    <Form {...form} className='kicl-inline-size-columns-5' onSubmit={submit}>
      <Layout
        alignContent='start'
        alignItems='start'
        autoFlow='row'
        gap='narrow'
      >
        <fieldset className='kicl-inline-size-full' disabled={busy || cooling}>
          <Field />
          <Submit />
          <Status />
          <Cooling />
        </fieldset>
      </Layout>
    </Form>
  );
};

export { Generate };
