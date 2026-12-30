"use client";

import { useState } from "react";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { FileInput } from "@astryxdesign/core/FileInput";

export function ImportLeadsDialog({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [files, setFiles] = useState<File[]>([]);
  const [done, setDone] = useState(false);
  const close = () => { setFiles([]); setDone(false); onClose(); };

  return (
    <Dialog isOpen={isOpen} onOpenChange={(open) => { if (!open) close(); }} width={560} purpose="form" padding={6}>
      <VStack gap={4}>
        <DialogHeader title="Import leads" subtitle="Drop a lead list to add it to the pipeline" onOpenChange={(open) => { if (!open) close(); }} />
        <FileInput
          label="Lead files"
          isLabelHidden
          mode="dropzone"
          isMultiple
          accept=".pdf,.xlsx,.xls,.csv,.doc,.docx"
          maxSize={10 * 1024 * 1024}
          placeholder="Drop PDF, Excel, CSV or Word files here, or click to browse"
          description="Up to 10 MB each"
          value={files}
          onChange={(next) => { setFiles(next ? ([] as File[]).concat(next) : []); setDone(false); }}
        />
        {done ? (
          <Text weight="medium">
            {files.length} file{files.length === 1 ? "" : "s"} received. This is a demo, so no rows were read or uploaded.
          </Text>
        ) : null}
        <HStack gap={2} justify="end">
          <Button label={done ? "Close" : "Cancel"} variant="secondary" onClick={close} />
          {done ? null : <Button label="Import" variant="primary" isDisabled={files.length === 0} onClick={() => setDone(true)} />}
        </HStack>
      </VStack>
    </Dialog>
  );
}
