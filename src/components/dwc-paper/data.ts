// Generated from the real result files. Do not edit by hand.
// Sources are named in the page and in each chart caption.
export const DATA = {
 "desktop": {
  "keygen": {
   "hash_chain": [
    0.078728,
    0.237093,
    0.255624,
    0.52015
   ],
   "chebyshev_naive": [
    0.579455,
    9.309639,
    38.95116,
    159.463509
   ],
   "chebyshev_matrix": [
    0.944627,
    3.417613,
    6.818039,
    15.166045
   ],
   "chebyshev_single_pass_schedule": [
    0.029201,
    0.139026,
    0.282867,
    0.537434
   ],
   "dwc_hkdf_ticket": [
    0.22617,
    1.065011,
    1.944228,
    3.988679
   ],
   "dwc_fastauth_chebyshev_hkdf": [
    0.281138,
    1.147663,
    2.399168,
    4.644896
   ]
  },
  "access": {
   "hash_chain_sequential": [
    0.031576,
    0.12843,
    0.263136,
    0.52777
   ],
   "chebyshev_cold_matrix_o_log_i": [
    0.008035,
    0.008682,
    0.009166,
    0.009642
   ],
   "chebyshev_warm_precomputed_o_1": [
    0.002584,
    0.002432,
    0.002447,
    0.002462
   ],
   "pure_hkdf_direct": [
    0.003524,
    0.002263,
    0.002238,
    0.002333
   ]
  },
  "auth": {
   "ev_csp_request_auth": 0.003499,
   "csp_ticket_construction": 0.006903,
   "rsu_ticket_verification": 0.003685,
   "ev_rsu_mutual_auth": 0.02214,
   "rsu_pad_provisioning": 0.008612,
   "ev_pad_mutual_auth": 0.012576,
   "ecc_p256_scalar_reference": 0.054807
  }
 },
 "pi": {
  "keygen": {
   "hash_chain": [
    1.223476,
    4.786927,
    9.534636,
    19.06922
   ],
   "chebyshev_naive": [
    20.69639,
    301.847008,
    1184.282691,
    4693.11979
   ],
   "chebyshev_matrix": [
    18.974994,
    97.89958,
    219.482144,
    488.644074
   ],
   "chebyshev_single_pass_schedule": [
    0.802858,
    3.19664,
    6.374582,
    12.726457
   ],
   "dwc_hkdf_ticket": [
    7.698634,
    30.819173,
    61.651109,
    122.418329
   ],
   "dwc_fastauth_chebyshev_hkdf": [
    9.171958,
    36.35575,
    73.403059,
    146.413588
   ]
  },
  "access": {
   "hash_chain_sequential": [
    1.086189,
    4.316216,
    8.60535,
    17.211012
   ],
   "chebyshev_cold_matrix_o_log_i": [
    0.284373,
    0.324216,
    0.343539,
    0.364685
   ],
   "chebyshev_warm_precomputed_o_1": [
    0.081197,
    0.081458,
    0.081198,
    0.08151
   ],
   "pure_hkdf_direct": [
    0.075416,
    0.075207,
    0.074843,
    0.075364
   ]
  },
  "auth": {
   "ev_csp_request_auth": 0.123385,
   "csp_ticket_construction": 0.254738,
   "rsu_ticket_verification": 0.160155,
   "ev_rsu_mutual_auth": 0.807025,
   "rsu_pad_provisioning": 0.339216,
   "ev_pad_mutual_auth": 0.429372,
   "ecc_p256_scalar_reference": 0.974628
  }
 },
 "counts": [
  100,
  400,
  800,
  1600
 ],
 "comm": {
  "chebyshev_seed_material_bytes": 48,
  "rsu_ticket_bytes": 289,
  "compact_rsu_ticket_bytes": 117,
  "ev_rsu_auth_messages_bytes": 397,
  "compact_ev_rsu_auth_messages_bytes": 225,
  "ev_pad_auth_messages_bytes": 142
 },
 "windows": {
  "window_counts": [
   16,
   32,
   64,
   128,
   1600
  ],
  "recommended_window_rsus": 64,
  "standard": [
   {
    "window_rsus": 16,
    "authorization_context_bytes": 5376,
    "ev_context_bytes": 5408
   },
   {
    "window_rsus": 32,
    "authorization_context_bytes": 10704,
    "ev_context_bytes": 10736
   },
   {
    "window_rsus": 64,
    "authorization_context_bytes": 21360,
    "ev_context_bytes": 21392
   },
   {
    "window_rsus": 128,
    "authorization_context_bytes": 42672,
    "ev_context_bytes": 42704
   },
   {
    "window_rsus": 1600,
    "authorization_context_bytes": 532848,
    "ev_context_bytes": 532880
   }
  ],
  "compact_v2": [
   {
    "window_rsus": 16,
    "authorization_context_bytes": 2624,
    "ev_context_bytes": 2656
   },
   {
    "window_rsus": 32,
    "authorization_context_bytes": 5200,
    "ev_context_bytes": 5232
   },
   {
    "window_rsus": 64,
    "authorization_context_bytes": 10352,
    "ev_context_bytes": 10384
   },
   {
    "window_rsus": 128,
    "authorization_context_bytes": 20656,
    "ev_context_bytes": 20688
   },
   {
    "window_rsus": 1600,
    "authorization_context_bytes": 257648,
    "ev_context_bytes": 257680
   }
  ]
 },
 "mem": {
  "ev_context_bytes_for_1600": 532880,
  "compact_ev_context_bytes_for_1600": 257680,
  "rsu_ticket_session_state_bytes": 461,
  "compact_rsu_ticket_session_state_bytes": 289,
  "pad_short_lived_key_state_bytes": 108,
  "pre_distribution_baseline_storage_bytes_for_1600": 51200,
  "hash_chain_state_bytes": 32,
  "hkdf_baseline_state_bytes_for_1600": 462432
 },
 "sweep": [
  {
   "n": 16,
   "hash": 0.000377551,
   "cold": 0.000627186,
   "warm": 0.0001625,
   "hkdf": 0.000133906
  },
  {
   "n": 32,
   "hash": 0.000402551,
   "cold": 0.000419322,
   "warm": 9.6667e-05,
   "hkdf": 8.4426e-05
  },
  {
   "n": 64,
   "hash": 0.000798384,
   "cold": 0.000526457,
   "warm": 0.000313541,
   "hkdf": 8.4792e-05
  },
  {
   "n": 128,
   "hash": 0.00161958,
   "cold": 0.000649634,
   "warm": 0.000105781,
   "hkdf": 8.1614e-05
  },
  {
   "n": 256,
   "hash": 0.003013067,
   "cold": 0.000520519,
   "warm": 8.552e-05,
   "hkdf": 0.000148177
  },
  {
   "n": 512,
   "hash": 0.005819155,
   "cold": 0.000594738,
   "warm": 0.000105572,
   "hkdf": 8.4427e-05
  },
  {
   "n": 1024,
   "hash": 0.011735861,
   "cold": 0.00079005,
   "warm": 9.8593e-05,
   "hkdf": 0.000100625
  },
  {
   "n": 2048,
   "hash": 0.033720607,
   "cold": 0.001469529,
   "warm": 0.000613436,
   "hkdf": 0.000217187
  },
  {
   "n": 4096,
   "hash": 0.049444376,
   "cold": 0.000678696,
   "warm": 8.6666e-05,
   "hkdf": 9.0781e-05
  },
  {
   "n": 8192,
   "hash": 0.096766101,
   "cold": 0.000672551,
   "warm": 8.8177e-05,
   "hkdf": 8.8021e-05
  },
  {
   "n": 16384,
   "hash": 0.194665742,
   "cold": 0.001074217,
   "warm": 0.000101823,
   "hkdf": 8.9687e-05
  },
  {
   "n": 32768,
   "hash": 0.396920113,
   "cold": 0.0007063,
   "warm": 9.1406e-05,
   "hkdf": 9.7812e-05
  },
  {
   "n": 65536,
   "hash": 0.791159969,
   "cold": 0.00088255,
   "warm": 8.9687e-05,
   "hkdf": 8.8386e-05
  },
  {
   "n": 131072,
   "hash": 1.623143285,
   "cold": 0.000886457,
   "warm": 8.8594e-05,
   "hkdf": 8.1406e-05
  },
  {
   "n": 262144,
   "hash": 3.148695032,
   "cold": 0.000936613,
   "warm": 9.7239e-05,
   "hkdf": 8.4323e-05
  },
  {
   "n": 524288,
   "hash": 6.360028753,
   "cold": 0.001281352,
   "warm": 0.000140365,
   "hkdf": 0.000148958
  }
 ]
} as const;
