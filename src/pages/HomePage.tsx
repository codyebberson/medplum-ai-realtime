// SPDX-FileCopyrightText: Copyright Orangebot, Inc. and Medplum contributors
// SPDX-License-Identifier: Apache-2.0
import { Title } from '@mantine/core';
import type { Practitioner } from '@medplum/fhirtypes';
import { Document, ResourceName, useMedplumProfile } from '@medplum/react';
import type { JSX } from 'react';
import { useWhisper } from '../hooks/useWhisper';

export function HomePage(): JSX.Element {
  const profile = useMedplumProfile() as Practitioner;

  const whisper = useWhisper({
    onTranscript: (text) => {
      console.log('Transcript:', text);
    },
  });

  return (
    <Document>
      <Title>
        Welcome <ResourceName value={profile} link />
      </Title>
      <button onClick={whisper.start}>Start</button>
      <button onClick={whisper.stop}>Stop</button>

      <div>Status: {whisper.status}</div>

      {whisper.transcripts.map((item) => (
        <div key={item.timestamp}>{item.text}</div>
      ))}

      {whisper.status === 'speech_started' && <div>Listening...</div>}
    </Document>
  );
}
