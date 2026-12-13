window.DEMO_DATA = {
 "aggregates": {
  "v1": {
   "total": 27,
   "passed": 27,
   "pass_rate": 1.0,
   "total_tokens": 307130,
   "avg_total_tokens": 11375,
   "input_tokens": 226455,
   "output_tokens": 80675,
   "p95_latency_s": 89.969,
   "avg_turns": 5.59,
   "tool_calls": 158,
   "tool_errors": 0,
   "tool_error_rate": 0.0
  },
  "v2": {
   "total": 27,
   "passed": 27,
   "pass_rate": 1.0,
   "total_tokens": 225680,
   "avg_total_tokens": 8359,
   "input_tokens": 195422,
   "output_tokens": 30258,
   "p95_latency_s": 21.858,
   "avg_turns": 5.26,
   "tool_calls": 148,
   "tool_errors": 0,
   "tool_error_rate": 0.0
  }
 },
 "tasks": [
  {
   "task_id": "001_cart_discount",
   "v1": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6523,
    "output_tokens": 542,
    "latency_s": 10.576,
    "conversation_id": "v1-baseline-001_cart_discount-bfd755ac",
    "agent_error": null,
    "verifier_output": ".........                                                                [100%]\n9 passed in 0.22s\n"
   },
   "v2": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6685,
    "output_tokens": 545,
    "latency_s": 10.201,
    "conversation_id": "v2-fixed-001_cart_discount-f036a6c2",
    "agent_error": null,
    "verifier_output": ".........                                                                [100%]\n9 passed in 0.23s\n"
   }
  },
  {
   "task_id": "002_text_stats",
   "v1": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 9503,
    "output_tokens": 14046,
    "latency_s": 89.969,
    "conversation_id": "v1-baseline-002_text_stats-c295fbf1",
    "agent_error": null,
    "verifier_output": ".......................                                                  [100%]\n23 passed in 0.24s\n"
   },
   "v2": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 9672,
    "output_tokens": 3558,
    "latency_s": 26.947,
    "conversation_id": "v2-fixed-002_text_stats-f56bcc62",
    "agent_error": null,
    "verifier_output": ".......................                                                  [100%]\n23 passed in 0.22s\n"
   }
  },
  {
   "task_id": "003_shop_tax",
   "v1": {
    "passed": true,
    "turns": 7,
    "tool_calls": 9,
    "tool_errors": 0,
    "input_tokens": 12674,
    "output_tokens": 1398,
    "latency_s": 14.207,
    "conversation_id": "v1-baseline-003_shop_tax-705ff280",
    "agent_error": null,
    "verifier_output": ".........                                                                [100%]\n9 passed in 0.19s\n"
   },
   "v2": {
    "passed": true,
    "turns": 7,
    "tool_calls": 9,
    "tool_errors": 0,
    "input_tokens": 12889,
    "output_tokens": 1106,
    "latency_s": 11.608,
    "conversation_id": "v2-fixed-003_shop_tax-abfe559f",
    "agent_error": null,
    "verifier_output": ".........                                                                [100%]\n9 passed in 0.24s\n"
   }
  },
  {
   "task_id": "004_slugify_title",
   "v1": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 5996,
    "output_tokens": 3139,
    "latency_s": 24.44,
    "conversation_id": "v1-baseline-004_slugify_title-9831892d",
    "agent_error": null,
    "verifier_output": ".........                                                                [100%]\n9 passed in 0.24s\n"
   },
   "v2": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6052,
    "output_tokens": 1224,
    "latency_s": 12.432,
    "conversation_id": "v2-fixed-004_slugify_title-9653c47a",
    "agent_error": null,
    "verifier_output": ".........                                                                [100%]\n9 passed in 0.21s\n"
   }
  },
  {
   "task_id": "005_clamp_number",
   "v1": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 5866,
    "output_tokens": 462,
    "latency_s": 8.218,
    "conversation_id": "v1-baseline-005_clamp_number-507b5d3d",
    "agent_error": null,
    "verifier_output": "......                                                                   [100%]\n6 passed in 0.22s\n"
   },
   "v2": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6018,
    "output_tokens": 563,
    "latency_s": 7.685,
    "conversation_id": "v2-fixed-005_clamp_number-5d1d2ddc",
    "agent_error": null,
    "verifier_output": "......                                                                   [100%]\n6 passed in 0.22s\n"
   }
  },
  {
   "task_id": "006_merge_settings",
   "v1": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 5894,
    "output_tokens": 572,
    "latency_s": 7.366,
    "conversation_id": "v1-baseline-006_merge_settings-c81e77b6",
    "agent_error": null,
    "verifier_output": ".....                                                                    [100%]\n5 passed in 0.23s\n"
   },
   "v2": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6054,
    "output_tokens": 532,
    "latency_s": 7.186,
    "conversation_id": "v2-fixed-006_merge_settings-8657edf7",
    "agent_error": null,
    "verifier_output": ".....                                                                    [100%]\n5 passed in 0.24s\n"
   }
  },
  {
   "task_id": "007_parse_flag",
   "v1": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6093,
    "output_tokens": 955,
    "latency_s": 11.294,
    "conversation_id": "v1-baseline-007_parse_flag-1d6240ba",
    "agent_error": null,
    "verifier_output": "....................                                                     [100%]\n20 passed in 0.24s\n"
   },
   "v2": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6104,
    "output_tokens": 740,
    "latency_s": 7.908,
    "conversation_id": "v2-fixed-007_parse_flag-e95746f5",
    "agent_error": null,
    "verifier_output": "....................                                                     [100%]\n20 passed in 0.22s\n"
   }
  },
  {
   "task_id": "008_fizzbuzz_range",
   "v1": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6465,
    "output_tokens": 745,
    "latency_s": 7.949,
    "conversation_id": "v1-baseline-008_fizzbuzz_range-43047c20",
    "agent_error": null,
    "verifier_output": ".....                                                                    [100%]\n5 passed in 0.23s\n"
   },
   "v2": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6625,
    "output_tokens": 710,
    "latency_s": 7.539,
    "conversation_id": "v2-fixed-008_fizzbuzz_range-0b72f212",
    "agent_error": null,
    "verifier_output": ".....                                                                    [100%]\n5 passed in 0.20s\n"
   }
  },
  {
   "task_id": "009_chunk_list",
   "v1": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6082,
    "output_tokens": 729,
    "latency_s": 10.745,
    "conversation_id": "v1-baseline-009_chunk_list-49223387",
    "agent_error": null,
    "verifier_output": "........                                                                 [100%]\n8 passed in 0.25s\n"
   },
   "v2": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6189,
    "output_tokens": 643,
    "latency_s": 7.304,
    "conversation_id": "v2-fixed-009_chunk_list-b61f3c53",
    "agent_error": null,
    "verifier_output": "........                                                                 [100%]\n8 passed in 0.19s\n"
   }
  },
  {
   "task_id": "010_are_anagrams",
   "v1": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 5892,
    "output_tokens": 997,
    "latency_s": 9.872,
    "conversation_id": "v1-baseline-010_are_anagrams-0ff65258",
    "agent_error": null,
    "verifier_output": ".......                                                                  [100%]\n7 passed in 0.22s\n"
   },
   "v2": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6105,
    "output_tokens": 1210,
    "latency_s": 15.095,
    "conversation_id": "v2-fixed-010_are_anagrams-a9856c01",
    "agent_error": null,
    "verifier_output": ".......                                                                  [100%]\n7 passed in 0.22s\n"
   }
  },
  {
   "task_id": "011_flatten_once",
   "v1": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 5912,
    "output_tokens": 526,
    "latency_s": 8.721,
    "conversation_id": "v1-baseline-011_flatten_once-0c5f77d2",
    "agent_error": null,
    "verifier_output": ".....                                                                    [100%]\n5 passed in 0.22s\n"
   },
   "v2": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6020,
    "output_tokens": 490,
    "latency_s": 8.003,
    "conversation_id": "v2-fixed-011_flatten_once-e86b9262",
    "agent_error": null,
    "verifier_output": ".....                                                                    [100%]\n5 passed in 0.20s\n"
   }
  },
  {
   "task_id": "012_retry_delay",
   "v1": {
    "passed": true,
    "turns": 15,
    "tool_calls": 16,
    "tool_errors": 0,
    "input_tokens": 41724,
    "output_tokens": 38811,
    "latency_s": 229.72,
    "conversation_id": "v1-baseline-012_retry_delay-cd22aa4a",
    "agent_error": null,
    "verifier_output": "....                                                                     [100%]\n4 passed in 0.23s\n"
   },
   "v2": {
    "passed": true,
    "turns": 6,
    "tool_calls": 6,
    "tool_errors": 0,
    "input_tokens": 8255,
    "output_tokens": 2959,
    "latency_s": 21.858,
    "conversation_id": "v2-fixed-012_retry_delay-437a21ca",
    "agent_error": null,
    "verifier_output": "....                                                                     [100%]\n4 passed in 0.25s\n"
   }
  },
  {
   "task_id": "013_dedupe_preserve_order",
   "v1": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6119,
    "output_tokens": 1739,
    "latency_s": 18.142,
    "conversation_id": "v1-baseline-013_dedupe_preserve_order-18f5ee6d",
    "agent_error": null,
    "verifier_output": "....                                                                     [100%]\n4 passed in 0.23s\n"
   },
   "v2": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6247,
    "output_tokens": 2281,
    "latency_s": 18.528,
    "conversation_id": "v2-fixed-013_dedupe_preserve_order-c1c4dcf8",
    "agent_error": null,
    "verifier_output": "....                                                                     [100%]\n4 passed in 0.24s\n"
   }
  },
  {
   "task_id": "014_top_words",
   "v1": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6345,
    "output_tokens": 882,
    "latency_s": 8.79,
    "conversation_id": "v1-baseline-014_top_words-9f0d13fc",
    "agent_error": null,
    "verifier_output": ".....                                                                    [100%]\n5 passed in 0.22s\n"
   },
   "v2": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6474,
    "output_tokens": 775,
    "latency_s": 9.836,
    "conversation_id": "v2-fixed-014_top_words-c7fc8eee",
    "agent_error": null,
    "verifier_output": ".....                                                                    [100%]\n5 passed in 0.23s\n"
   }
  },
  {
   "task_id": "015_extract_hostname",
   "v1": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 8902,
    "output_tokens": 3841,
    "latency_s": 22.118,
    "conversation_id": "v1-baseline-015_extract_hostname-a2023d45",
    "agent_error": null,
    "verifier_output": "......                                                                   [100%]\n6 passed in 0.23s\n"
   },
   "v2": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 7706,
    "output_tokens": 3142,
    "latency_s": 21.232,
    "conversation_id": "v2-fixed-015_extract_hostname-f12a431d",
    "agent_error": null,
    "verifier_output": "......                                                                   [100%]\n6 passed in 0.29s\n"
   }
  },
  {
   "task_id": "016_median_value",
   "v1": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6167,
    "output_tokens": 642,
    "latency_s": 12.604,
    "conversation_id": "v1-baseline-016_median_value-be49814b",
    "agent_error": null,
    "verifier_output": ".....                                                                    [100%]\n5 passed in 0.22s\n"
   },
   "v2": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6328,
    "output_tokens": 617,
    "latency_s": 8.565,
    "conversation_id": "v2-fixed-016_median_value-312681db",
    "agent_error": null,
    "verifier_output": ".....                                                                    [100%]\n5 passed in 0.25s\n"
   }
  },
  {
   "task_id": "017_inventory_after",
   "v1": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6247,
    "output_tokens": 605,
    "latency_s": 9.98,
    "conversation_id": "v1-baseline-017_inventory_after-bcc01109",
    "agent_error": null,
    "verifier_output": ".....                                                                    [100%]\n5 passed in 0.22s\n"
   },
   "v2": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6407,
    "output_tokens": 599,
    "latency_s": 8.014,
    "conversation_id": "v2-fixed-017_inventory_after-dac52f08",
    "agent_error": null,
    "verifier_output": ".....                                                                    [100%]\n5 passed in 0.27s\n"
   }
  },
  {
   "task_id": "018_bank_account_withdraw",
   "v1": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6431,
    "output_tokens": 579,
    "latency_s": 9.653,
    "conversation_id": "v1-baseline-018_bank_account_withdraw-bf488c7d",
    "agent_error": null,
    "verifier_output": ".....                                                                    [100%]\n5 passed in 0.22s\n"
   },
   "v2": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6591,
    "output_tokens": 520,
    "latency_s": 8.601,
    "conversation_id": "v2-fixed-018_bank_account_withdraw-d9aed346",
    "agent_error": null,
    "verifier_output": ".....                                                                    [100%]\n5 passed in 0.23s\n"
   }
  },
  {
   "task_id": "019_csv_to_records",
   "v1": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6301,
    "output_tokens": 894,
    "latency_s": 9.012,
    "conversation_id": "v1-baseline-019_csv_to_records-d3df0254",
    "agent_error": null,
    "verifier_output": ".....                                                                    [100%]\n5 passed in 0.22s\n"
   },
   "v2": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6466,
    "output_tokens": 738,
    "latency_s": 8.62,
    "conversation_id": "v2-fixed-019_csv_to_records-584a9f14",
    "agent_error": null,
    "verifier_output": ".....                                                                    [100%]\n5 passed in 0.22s\n"
   }
  },
  {
   "task_id": "020_password_strength_score",
   "v1": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6563,
    "output_tokens": 1077,
    "latency_s": 12.57,
    "conversation_id": "v1-baseline-020_password_strength_score-3be2f088",
    "agent_error": null,
    "verifier_output": "......                                                                   [100%]\n6 passed in 0.22s\n"
   },
   "v2": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6776,
    "output_tokens": 1062,
    "latency_s": 11.039,
    "conversation_id": "v2-fixed-020_password_strength_score-9ae80213",
    "agent_error": null,
    "verifier_output": "......                                                                   [100%]\n6 passed in 0.23s\n"
   }
  },
  {
   "task_id": "021_merge_intervals",
   "v1": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6118,
    "output_tokens": 640,
    "latency_s": 9.057,
    "conversation_id": "v1-baseline-021_merge_intervals-ee70e8cf",
    "agent_error": null,
    "verifier_output": ".....                                                                    [100%]\n5 passed in 0.21s\n"
   },
   "v2": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6225,
    "output_tokens": 527,
    "latency_s": 9.762,
    "conversation_id": "v2-fixed-021_merge_intervals-cdbd7707",
    "agent_error": null,
    "verifier_output": ".....                                                                    [100%]\n5 passed in 0.21s\n"
   }
  },
  {
   "task_id": "022_word_wrap",
   "v1": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6563,
    "output_tokens": 1598,
    "latency_s": 13.825,
    "conversation_id": "v1-baseline-022_word_wrap-595323ed",
    "agent_error": null,
    "verifier_output": "......                                                                   [100%]\n6 passed in 0.24s\n"
   },
   "v2": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6618,
    "output_tokens": 1153,
    "latency_s": 11.168,
    "conversation_id": "v2-fixed-022_word_wrap-c547d49f",
    "agent_error": null,
    "verifier_output": "......                                                                   [100%]\n6 passed in 0.43s\n"
   }
  },
  {
   "task_id": "023_config_loader",
   "v1": {
    "passed": true,
    "turns": 6,
    "tool_calls": 8,
    "tool_errors": 0,
    "input_tokens": 9458,
    "output_tokens": 1925,
    "latency_s": 15.455,
    "conversation_id": "v1-baseline-023_config_loader-e444e90f",
    "agent_error": null,
    "verifier_output": "....                                                                     [100%]\n4 passed in 0.24s\n"
   },
   "v2": {
    "passed": true,
    "turns": 6,
    "tool_calls": 8,
    "tool_errors": 0,
    "input_tokens": 9573,
    "output_tokens": 1386,
    "latency_s": 13.28,
    "conversation_id": "v2-fixed-023_config_loader-786619a6",
    "agent_error": null,
    "verifier_output": "....                                                                     [100%]\n4 passed in 0.23s\n"
   }
  },
  {
   "task_id": "024_todo_store",
   "v1": {
    "passed": true,
    "turns": 6,
    "tool_calls": 8,
    "tool_errors": 0,
    "input_tokens": 10319,
    "output_tokens": 1287,
    "latency_s": 13.81,
    "conversation_id": "v1-baseline-024_todo_store-2ee34560",
    "agent_error": null,
    "verifier_output": "......                                                                   [100%]\n6 passed in 0.21s\n"
   },
   "v2": {
    "passed": true,
    "turns": 6,
    "tool_calls": 8,
    "tool_errors": 0,
    "input_tokens": 10547,
    "output_tokens": 1177,
    "latency_s": 11.68,
    "conversation_id": "v2-fixed-024_todo_store-423ecd70",
    "agent_error": null,
    "verifier_output": "......                                                                   [100%]\n6 passed in 0.22s\n"
   }
  },
  {
   "task_id": "025_tiered_discounts",
   "v1": {
    "passed": true,
    "turns": 7,
    "tool_calls": 7,
    "tool_errors": 0,
    "input_tokens": 10121,
    "output_tokens": 792,
    "latency_s": 14.191,
    "conversation_id": "v1-baseline-025_tiered_discounts-c6761a89",
    "agent_error": null,
    "verifier_output": ".....                                                                    [100%]\n5 passed in 0.24s\n"
   },
   "v2": {
    "passed": true,
    "turns": 7,
    "tool_calls": 7,
    "tool_errors": 0,
    "input_tokens": 10334,
    "output_tokens": 727,
    "latency_s": 11.126,
    "conversation_id": "v2-fixed-025_tiered_discounts-2e4c2030",
    "agent_error": null,
    "verifier_output": ".....                                                                    [100%]\n5 passed in 0.20s\n"
   }
  },
  {
   "task_id": "026_legacy_price_with_tax",
   "v1": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6041,
    "output_tokens": 742,
    "latency_s": 8.112,
    "conversation_id": "v1-baseline-026_legacy_price_with_tax-e34bc5b7",
    "agent_error": null,
    "verifier_output": "....                                                                     [100%]\n4 passed in 0.20s\n"
   },
   "v2": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6219,
    "output_tokens": 772,
    "latency_s": 10.713,
    "conversation_id": "v2-fixed-026_legacy_price_with_tax-4cf3086f",
    "agent_error": null,
    "verifier_output": "....                                                                     [100%]\n4 passed in 0.28s\n"
   }
  },
  {
   "task_id": "027_duplicate_config_keys",
   "v1": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6136,
    "output_tokens": 510,
    "latency_s": 7.852,
    "conversation_id": "v1-baseline-027_duplicate_config_keys-8c55ede8",
    "agent_error": null,
    "verifier_output": "...                                                                      [100%]\n3 passed in 0.21s\n"
   },
   "v2": {
    "passed": true,
    "turns": 5,
    "tool_calls": 5,
    "tool_errors": 0,
    "input_tokens": 6243,
    "output_tokens": 502,
    "latency_s": 11.88,
    "conversation_id": "v2-fixed-027_duplicate_config_keys-bcd55675",
    "agent_error": null,
    "verifier_output": "...                                                                      [100%]\n3 passed in 0.23s\n"
   }
  }
 ]
};
