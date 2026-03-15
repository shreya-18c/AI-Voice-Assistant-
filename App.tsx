import React, { useEffect, useMemo, useRef, useState } from "react";
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import { createInitialAssistantState, advanceWithTranscript } from "./src/logic/assistant";
import { RecipeForm } from "./src/components/RecipeForm";
import { VoiceConsole } from "./src/components/VoiceConsole";
import { speakText } from "./src/services/voice";
import { RecipeDraft } from "./src/types";
import { STREAMING_WS_URL } from "./src/config";
import { StreamingClient, StreamingStatus } from "./src/services/streaming";

export default function App() {
  const [assistant, setAssistant] = useState(createInitialAssistantState());
  const [recipe, setRecipe] = useState<RecipeDraft>(assistant.recipe);
  const [listening, setListening] = useState(false);
  const [streamStatus, setStreamStatus] = useState<StreamingStatus>("idle");
  const clientRef = useRef<StreamingClient | null>(null);

  const prompt = useMemo(() => assistant.prompt, [assistant.prompt]);

  useEffect(() => {
    if (prompt) {
      speakText(prompt);
    }
  }, [prompt]);

  const handleTranscript = (text: string) => {
    setAssistant((prev) => {
      const next = advanceWithTranscript(prev, text);
      setRecipe(next.recipe);
      return next;
    });
  };

  useEffect(() => {
    clientRef.current = new StreamingClient(
      STREAMING_WS_URL,
      (event) => {
        if (event.type === "transcript") {
          handleTranscript(event.text);
        }
      },
      setStreamStatus
    );

    return () => {
      clientRef.current?.disconnect();
      clientRef.current = null;
    };
  }, []);

  useEffect(() => {
    const client = clientRef.current;
    if (!client) return;

    if (listening) {
      client.connect();
    } else {
      client.disconnect();
    }
  }, [listening]);

  const handleReset = () => {
    const fresh = createInitialAssistantState();
    setAssistant(fresh);
    setRecipe(fresh.recipe);
  };

  const handleSendText = (text: string) => {
    const client = clientRef.current;
    if (client && streamStatus === "open") {
      client.sendText(text);
    } else {
      handleTranscript(text);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Native Indian Recepies</Text>
          <Text style={styles.subtitle}>Voice-Activated Recipe Assistant</Text>
        </View>

        <VoiceConsole
          prompt={prompt}
          listening={listening}
          status={streamStatus}
          onToggleListening={() => setListening((value) => !value)}
          onSendText={handleSendText}
          onReset={handleReset}
          stage={assistant.stage}
        />

        <RecipeForm recipe={recipe} onChange={setRecipe} />

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Streaming is routed through a local proxy. Update the URL in src/config.ts.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f8f2e9"
  },
  container: {
    padding: 20,
    gap: 20
  },
  header: {
    alignItems: "flex-start",
    gap: 6
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#2b1d0f"
  },
  subtitle: {
    fontSize: 16,
    color: "#6b4f2f"
  },
  footer: {
    marginTop: 8
  },
  footerText: {
    fontSize: 12,
    color: "#7b6a58"
  }
});
