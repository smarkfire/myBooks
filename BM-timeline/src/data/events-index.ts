import type { TimelineEvent } from "./types";
import { ev_mcculloch_pitts } from "./events/mcculloch-pitts";
import { ev_turing_test } from "./events/turing-test";
import { ev_dartmouth } from "./events/dartmouth";
import { ev_perceptron } from "./events/perceptron";
import { ev_eliza } from "./events/eliza";
import { ev_xcon } from "./events/xcon";
import { ev_backprop } from "./events/backprop";
import { ev_lstm } from "./events/lstm";
import { ev_alexnet } from "./events/alexnet";
import { ev_word2vec } from "./events/word2vec";
import { ev_seq2seq } from "./events/seq2seq";
import { ev_attention } from "./events/attention";
import { ev_alphago } from "./events/alphago";
import { ev_transformer } from "./events/transformer";
import { ev_bert } from "./events/bert";
import { ev_gpt2 } from "./events/gpt2";
import { ev_gpt3 } from "./events/gpt3";
import { ev_instructgpt } from "./events/instructgpt";
import { ev_react } from "./events/react";
import { ev_chatgpt } from "./events/chatgpt";
import { ev_llama } from "./events/llama";
import { ev_gpt4 } from "./events/gpt4";
import { ev_o1 } from "./events/o1";
import { ev_computer_use } from "./events/computer-use";
import { ev_deepseek_r1 } from "./events/deepseek-r1";
import { ev_operator } from "./events/operator";
import { ev_cowork } from "./events/cowork";
import { ev_gpt5 } from "./events/gpt5";
import { ev_gemini_agent } from "./events/gemini-agent";

export const EVENTS: TimelineEvent[] = [
  ev_mcculloch_pitts,
  ev_turing_test,
  ev_dartmouth,
  ev_perceptron,
  ev_eliza,
  ev_xcon,
  ev_backprop,
  ev_lstm,
  ev_alexnet,
  ev_word2vec,
  ev_seq2seq,
  ev_attention,
  ev_alphago,
  ev_transformer,
  ev_bert,
  ev_gpt2,
  ev_gpt3,
  ev_instructgpt,
  ev_react,
  ev_chatgpt,
  ev_llama,
  ev_gpt4,
  ev_o1,
  ev_computer_use,
  ev_deepseek_r1,
  ev_operator,
  ev_cowork,
  ev_gpt5,
  ev_gemini_agent,
];
