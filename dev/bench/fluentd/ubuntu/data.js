window.BENCHMARK_DATA = {
  "lastUpdate": 1796150851046,
  "repoUrl": "https://github.com/aws/shim-loggers-for-containerd",
  "entries": {
    "Benchmark for awslogs": [
      {
        "commit": {
          "author": {
            "email": "ningziwe@amazon.com",
            "name": "Ziwen Ning",
            "username": "ningziwen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d03a1489d3c2d44645260123e40e106ea89a4977",
          "message": "ci: add basic benchmarking (#82)\n\n*Description of changes:*\r\n\r\nadd benchmarking for time and memory of sending a 1MB log\r\n\r\nResult page:\r\nhttps://aws.github.io/shim-loggers-for-containerd/dev/bench/\r\n\r\nUX improvements will come later in the gh-pages branch.\r\n\r\n\r\nBy submitting this pull request, I confirm that you can use, modify,\r\ncopy, and redistribute this contribution, under the terms of your\r\nchoice.\r\n\r\nSigned-off-by: Ziwen Ning <ningziwe@amazon.com>",
          "timestamp": "2023-09-29T15:15:33-07:00",
          "tree_id": "b2ed61664e0b68613dc0ae063baafe02520c112b",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/d03a1489d3c2d44645260123e40e106ea89a4977"
        },
        "date": 1696025833179,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 9327039149,
            "unit": "ns/op",
            "extra": "1 times\n2 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 40993112,
            "unit": "B/op",
            "extra": "1 times\n2 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 73526,
            "unit": "allocs/op",
            "extra": "1 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ningziwe@amazon.com",
            "name": "Ziwen Ning",
            "username": "ningziwen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0fe081af7810db59dd851915ee82e9604e725b34",
          "message": "ci: add lint for e2e and unit (#84)\n\n*Issue #, if available:*\r\n\r\n*Description of changes:*\r\n\r\n\r\nBy submitting this pull request, I confirm that you can use, modify,\r\ncopy, and redistribute this contribution, under the terms of your\r\nchoice.\r\n\r\nSigned-off-by: Ziwen Ning <ningziwe@amazon.com>",
          "timestamp": "2023-10-02T10:59:37-07:00",
          "tree_id": "0ea6ef376743fc77631ee2a4d138b5ef57a2d3f2",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/0fe081af7810db59dd851915ee82e9604e725b34"
        },
        "date": 1696269673317,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8880350431,
            "unit": "ns/op",
            "extra": "1 times\n2 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 43102688,
            "unit": "B/op",
            "extra": "1 times\n2 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 73491,
            "unit": "allocs/op",
            "extra": "1 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d2f8bb4879d80c164283cf75f7233d60934e264e",
          "message": "chore(deps): bump golang.org/x/net from 0.10.0 to 0.17.0 (#85)\n\nBumps [golang.org/x/net](https://github.com/golang/net) from 0.10.0 to\r\n0.17.0.\r\n<details>\r\n<summary>Commits</summary>\r\n<ul>\r\n<li><a\r\nhref=\"https://github.com/golang/net/commit/b225e7ca6dde1ef5a5ae5ce922861bda011cfabd\"><code>b225e7c</code></a>\r\nhttp2: limit maximum handler goroutines to MaxConcurrentStreams</li>\r\n<li><a\r\nhref=\"https://github.com/golang/net/commit/88194ad8ab44a02ea952c169883c3f57db6cf9f4\"><code>88194ad</code></a>\r\ngo.mod: update golang.org/x dependencies</li>\r\n<li><a\r\nhref=\"https://github.com/golang/net/commit/2b60a61f1e4cf3a5ecded0bd7e77ea168289e6de\"><code>2b60a61</code></a>\r\nquic: fix several bugs in flow control accounting</li>\r\n<li><a\r\nhref=\"https://github.com/golang/net/commit/73d82efb96cacc0c378bc150b56675fc191894b9\"><code>73d82ef</code></a>\r\nquic: handle DATA_BLOCKED frames</li>\r\n<li><a\r\nhref=\"https://github.com/golang/net/commit/5d5a036a503f8accd748f7453c0162115187be13\"><code>5d5a036</code></a>\r\nquic: handle streams moving from the data queue to the meta queue</li>\r\n<li><a\r\nhref=\"https://github.com/golang/net/commit/350aad2603e57013fafb1a9e2089a382fe67dc80\"><code>350aad2</code></a>\r\nquic: correctly extend peer's flow control window after MAX_DATA</li>\r\n<li><a\r\nhref=\"https://github.com/golang/net/commit/21814e71db756f39b69fb1a3e06350fa555a79b1\"><code>21814e7</code></a>\r\nquic: validate connection id transport parameters</li>\r\n<li><a\r\nhref=\"https://github.com/golang/net/commit/a600b3518eed7a9a4e24380b4b249cb986d9b64d\"><code>a600b35</code></a>\r\nquic: avoid redundant MAX_DATA updates</li>\r\n<li><a\r\nhref=\"https://github.com/golang/net/commit/ea633599b58dc6a50d33c7f5438edfaa8bc313df\"><code>ea63359</code></a>\r\nhttp2: check stream body is present on read timeout</li>\r\n<li><a\r\nhref=\"https://github.com/golang/net/commit/ddd8598e5694aa5e966e44573a53e895f6fa5eb2\"><code>ddd8598</code></a>\r\nquic: version negotiation</li>\r\n<li>Additional commits viewable in <a\r\nhref=\"https://github.com/golang/net/compare/v0.10.0...v0.17.0\">compare\r\nview</a></li>\r\n</ul>\r\n</details>\r\n<br />\r\n\r\n\r\n[![Dependabot compatibility\r\nscore](https://dependabot-badges.githubapp.com/badges/compatibility_score?dependency-name=golang.org/x/net&package-manager=go_modules&previous-version=0.10.0&new-version=0.17.0)](https://docs.github.com/en/github/managing-security-vulnerabilities/about-dependabot-security-updates#about-compatibility-scores)\r\n\r\nDependabot will resolve any conflicts with this PR as long as you don't\r\nalter it yourself. You can also trigger a rebase manually by commenting\r\n`@dependabot rebase`.\r\n\r\n[//]: # (dependabot-automerge-start)\r\n[//]: # (dependabot-automerge-end)\r\n\r\n---\r\n\r\n<details>\r\n<summary>Dependabot commands and options</summary>\r\n<br />\r\n\r\nYou can trigger Dependabot actions by commenting on this PR:\r\n- `@dependabot rebase` will rebase this PR\r\n- `@dependabot recreate` will recreate this PR, overwriting any edits\r\nthat have been made to it\r\n- `@dependabot merge` will merge this PR after your CI passes on it\r\n- `@dependabot squash and merge` will squash and merge this PR after\r\nyour CI passes on it\r\n- `@dependabot cancel merge` will cancel a previously requested merge\r\nand block automerging\r\n- `@dependabot reopen` will reopen this PR if it is closed\r\n- `@dependabot close` will close this PR and stop Dependabot recreating\r\nit. You can achieve the same result by closing it manually\r\n- `@dependabot show <dependency name> ignore conditions` will show all\r\nof the ignore conditions of the specified dependency\r\n- `@dependabot ignore this major version` will close this PR and stop\r\nDependabot creating any more for this major version (unless you reopen\r\nthe PR or upgrade to it yourself)\r\n- `@dependabot ignore this minor version` will close this PR and stop\r\nDependabot creating any more for this minor version (unless you reopen\r\nthe PR or upgrade to it yourself)\r\n- `@dependabot ignore this dependency` will close this PR and stop\r\nDependabot creating any more for this dependency (unless you reopen the\r\nPR or upgrade to it yourself)\r\nYou can disable automated security fix PRs for this repo from the\r\n[Security Alerts\r\npage](https://github.com/aws/shim-loggers-for-containerd/network/alerts).\r\n\r\n</details>\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-10-29T20:02:20-07:00",
          "tree_id": "e965326ced4128febe38348f47763884ddf45baf",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/d2f8bb4879d80c164283cf75f7233d60934e264e"
        },
        "date": 1698635046812,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 9293728208,
            "unit": "ns/op",
            "extra": "1 times\n2 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 42012152,
            "unit": "B/op",
            "extra": "1 times\n2 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 73989,
            "unit": "allocs/op",
            "extra": "1 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "53b6d6b72a4e19bc1dc236c8a753b9c68fdec750",
          "message": "chore(deps): bump google.golang.org/grpc from 1.53.0 to 1.56.3 (#86)\n\nBumps [google.golang.org/grpc](https://github.com/grpc/grpc-go) from\r\n1.53.0 to 1.56.3.\r\n<details>\r\n<summary>Release notes</summary>\r\n<p><em>Sourced from <a\r\nhref=\"https://github.com/grpc/grpc-go/releases\">google.golang.org/grpc's\r\nreleases</a>.</em></p>\r\n<blockquote>\r\n<h2>Release 1.56.3</h2>\r\n<h1>Security</h1>\r\n<ul>\r\n<li>\r\n<p>server: prohibit more than MaxConcurrentStreams handlers from running\r\nat once (CVE-2023-44487)</p>\r\n<p>In addition to this change, applications should ensure they do not\r\nleave running tasks behind related to the RPC before returning from\r\nmethod handlers, or should enforce appropriate limits on any such\r\nwork.</p>\r\n</li>\r\n</ul>\r\n<h2>Release 1.56.2</h2>\r\n<ul>\r\n<li>status: To fix a panic, <code>status.FromError</code> now returns an\r\nerror with <code>codes.Unknown</code> when the error implements the\r\n<code>GRPCStatus()</code> method, and calling <code>GRPCStatus()</code>\r\nreturns <code>nil</code>. (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6374\">#6374</a>)</li>\r\n</ul>\r\n<h2>Release 1.56.1</h2>\r\n<ul>\r\n<li>client: handle empty address lists correctly in\r\naddrConn.updateAddrs</li>\r\n</ul>\r\n<h2>Release 1.56.0</h2>\r\n<h1>New Features</h1>\r\n<ul>\r\n<li>client: support channel idleness using <code>WithIdleTimeout</code>\r\ndial option (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6263\">#6263</a>)\r\n<ul>\r\n<li>This feature is currently disabled by default, but will be enabled\r\nwith a 30 minute default in the future.</li>\r\n</ul>\r\n</li>\r\n<li>client: when using pickfirst, keep channel state in\r\nTRANSIENT_FAILURE until it becomes READY (<a\r\nhref=\"https://github.com/grpc/proposal/blob/master/A62-pick-first.md\">gRFC\r\nA62</a>) (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6306\">#6306</a>)</li>\r\n<li>xds: Add support for Custom LB Policies (<a\r\nhref=\"https://github.com/grpc/proposal/blob/master/A52-xds-custom-lb-policies.md\">gRFC\r\nA52</a>) (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6224\">#6224</a>)</li>\r\n<li>xds: support pick_first Custom LB policy (<a\r\nhref=\"https://github.com/grpc/proposal/blob/master/A62-pick-first.md\">gRFC\r\nA62</a>) (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6314\">#6314</a>)\r\n(<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6317\">#6317</a>)</li>\r\n<li>client: add support for pickfirst address shuffling (<a\r\nhref=\"https://github.com/grpc/proposal/blob/master/A62-pick-first.md\">gRFC\r\nA62</a>) (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6311\">#6311</a>)</li>\r\n<li>xds: Add support for String Matcher Header Matcher in RDS (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6313\">#6313</a>)</li>\r\n<li>xds/outlierdetection: Add Channelz Logger to Outlier Detection LB\r\n(<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6145\">#6145</a>)\r\n<ul>\r\n<li>Special Thanks: <a\r\nhref=\"https://github.com/s-matyukevich\"><code>@​s-matyukevich</code></a></li>\r\n</ul>\r\n</li>\r\n<li>xds: enable RLS in xDS by default (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6343\">#6343</a>)</li>\r\n<li>orca: add support for application_utilization field and missing\r\nrange checks on several metrics setters</li>\r\n<li>balancer/weightedroundrobin: add new LB policy for balancing between\r\nbackends based on their load reports (<a\r\nhref=\"https://github.com/grpc/proposal/blob/master/A58-client-side-weighted-round-robin-lb-policy.md\">gRFC\r\nA58</a>) (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6241\">#6241</a>)</li>\r\n<li>authz: add conversion of json to RBAC Audit Logging config (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6192\">#6192</a>)</li>\r\n<li>authz: add support for stdout logger (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6230\">#6230</a>\r\nand <a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6298\">#6298</a>)</li>\r\n<li>authz: support customizable audit functionality for authorization\r\npolicy (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6192\">#6192</a> <a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6230\">#6230</a> <a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6298\">#6298</a> <a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6158\">#6158</a> <a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6304\">#6304</a>\r\nand <a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6225\">#6225</a>)</li>\r\n</ul>\r\n<h1>Bug Fixes</h1>\r\n<ul>\r\n<li>orca: fix a race at startup of out-of-band metric subscriptions that\r\nwould cause the report interval to request 0 (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6245\">#6245</a>)</li>\r\n<li>xds/xdsresource: Fix Outlier Detection Config Handling and correctly\r\nset xDS Defaults (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6361\">#6361</a>)</li>\r\n<li>xds/outlierdetection: Fix Outlier Detection Config Handling by\r\nsetting defaults in ParseConfig() (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6361\">#6361</a>)</li>\r\n</ul>\r\n<h1>API Changes</h1>\r\n<ul>\r\n<li>orca: allow a ServerMetricsProvider to be passed to the ORCA service\r\nand ServerOption (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6223\">#6223</a>)</li>\r\n</ul>\r\n<h2>Release 1.55.1</h2>\r\n<ul>\r\n<li>status: To fix a panic, <code>status.FromError</code> now returns an\r\nerror with <code>codes.Unknown</code> when the error implements the\r\n<code>GRPCStatus()</code> method, and calling <code>GRPCStatus()</code>\r\nreturns <code>nil</code>. (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6374\">#6374</a>)</li>\r\n</ul>\r\n<h2>Release 1.55.0</h2>\r\n<h1>Behavior Changes</h1>\r\n<ul>\r\n<li>xds: enable federation support by default (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6151\">#6151</a>)</li>\r\n<li>status: <code>status.Code</code> and <code>status.FromError</code>\r\nhandle wrapped errors (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6031\">#6031</a>\r\nand <a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6150\">#6150</a>)</li>\r\n</ul>\r\n<!-- raw HTML omitted -->\r\n</blockquote>\r\n<p>... (truncated)</p>\r\n</details>\r\n<details>\r\n<summary>Commits</summary>\r\n<ul>\r\n<li><a\r\nhref=\"https://github.com/grpc/grpc-go/commit/1055b481ed2204a29d233286b9b50c42b63f8825\"><code>1055b48</code></a>\r\nUpdate version.go to 1.56.3 (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6713\">#6713</a>)</li>\r\n<li><a\r\nhref=\"https://github.com/grpc/grpc-go/commit/5efd7bd73e11fea58d1c7f1c110902e78a286299\"><code>5efd7bd</code></a>\r\nserver: prohibit more than MaxConcurrentStreams handlers from running at\r\nonce...</li>\r\n<li><a\r\nhref=\"https://github.com/grpc/grpc-go/commit/bd1f038e7234580c2694e433bec5cd97e7b7f662\"><code>bd1f038</code></a>\r\nUpgrade version.go to 1.56.3-dev (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6434\">#6434</a>)</li>\r\n<li><a\r\nhref=\"https://github.com/grpc/grpc-go/commit/faab8736bf73291f92b867d5dae31c927d53d508\"><code>faab873</code></a>\r\nUpdate version.go to v1.56.2 (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6432\">#6432</a>)</li>\r\n<li><a\r\nhref=\"https://github.com/grpc/grpc-go/commit/6b0b291d79831b1c8caafceec268b82c92253f96\"><code>6b0b291</code></a>\r\nstatus: fix panic when servers return a wrapped error with status OK (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6374\">#6374</a>)\r\n...</li>\r\n<li><a\r\nhref=\"https://github.com/grpc/grpc-go/commit/ed56401aa514462d5371713b8ec5c889da33953c\"><code>ed56401</code></a>\r\n[PSM interop] Don't fail target if sub-target already failed (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6390\">#6390</a>)\r\n(<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6405\">#6405</a>)</li>\r\n<li><a\r\nhref=\"https://github.com/grpc/grpc-go/commit/cd6a794f0bdcf9a216e8f4d3c5717faf96d9fd78\"><code>cd6a794</code></a>\r\nUpdate version.go to v1.56.2-dev (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6387\">#6387</a>)</li>\r\n<li><a\r\nhref=\"https://github.com/grpc/grpc-go/commit/5b67e5ea449ef0686a0c0b6de48cd4cb63e3db2a\"><code>5b67e5e</code></a>\r\nUpdate version.go to v1.56.1 (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6386\">#6386</a>)</li>\r\n<li><a\r\nhref=\"https://github.com/grpc/grpc-go/commit/d0f5150384a87f9fcac488a9c18727a55b7354c1\"><code>d0f5150</code></a>\r\nclient: handle empty address lists correctly in addrConn.updateAddrs (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6354\">#6354</a>)\r\n...</li>\r\n<li><a\r\nhref=\"https://github.com/grpc/grpc-go/commit/997c1ea101cc5d496d2b148388f1df49632a9171\"><code>997c1ea</code></a>\r\nChange version to 1.56.1-dev (<a\r\nhref=\"https://redirect.github.com/grpc/grpc-go/issues/6345\">#6345</a>)</li>\r\n<li>Additional commits viewable in <a\r\nhref=\"https://github.com/grpc/grpc-go/compare/v1.53.0...v1.56.3\">compare\r\nview</a></li>\r\n</ul>\r\n</details>\r\n<br />\r\n\r\n\r\n[![Dependabot compatibility\r\nscore](https://dependabot-badges.githubapp.com/badges/compatibility_score?dependency-name=google.golang.org/grpc&package-manager=go_modules&previous-version=1.53.0&new-version=1.56.3)](https://docs.github.com/en/github/managing-security-vulnerabilities/about-dependabot-security-updates#about-compatibility-scores)\r\n\r\nDependabot will resolve any conflicts with this PR as long as you don't\r\nalter it yourself. You can also trigger a rebase manually by commenting\r\n`@dependabot rebase`.\r\n\r\n[//]: # (dependabot-automerge-start)\r\n[//]: # (dependabot-automerge-end)\r\n\r\n---\r\n\r\n<details>\r\n<summary>Dependabot commands and options</summary>\r\n<br />\r\n\r\nYou can trigger Dependabot actions by commenting on this PR:\r\n- `@dependabot rebase` will rebase this PR\r\n- `@dependabot recreate` will recreate this PR, overwriting any edits\r\nthat have been made to it\r\n- `@dependabot merge` will merge this PR after your CI passes on it\r\n- `@dependabot squash and merge` will squash and merge this PR after\r\nyour CI passes on it\r\n- `@dependabot cancel merge` will cancel a previously requested merge\r\nand block automerging\r\n- `@dependabot reopen` will reopen this PR if it is closed\r\n- `@dependabot close` will close this PR and stop Dependabot recreating\r\nit. You can achieve the same result by closing it manually\r\n- `@dependabot show <dependency name> ignore conditions` will show all\r\nof the ignore conditions of the specified dependency\r\n- `@dependabot ignore this major version` will close this PR and stop\r\nDependabot creating any more for this major version (unless you reopen\r\nthe PR or upgrade to it yourself)\r\n- `@dependabot ignore this minor version` will close this PR and stop\r\nDependabot creating any more for this minor version (unless you reopen\r\nthe PR or upgrade to it yourself)\r\n- `@dependabot ignore this dependency` will close this PR and stop\r\nDependabot creating any more for this dependency (unless you reopen the\r\nPR or upgrade to it yourself)\r\nYou can disable automated security fix PRs for this repo from the\r\n[Security Alerts\r\npage](https://github.com/aws/shim-loggers-for-containerd/network/alerts).\r\n\r\n</details>\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-10-29T20:02:59-07:00",
          "tree_id": "06ebe0247e0691a199794baa4585130aa0abe2d9",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/53b6d6b72a4e19bc1dc236c8a753b9c68fdec750"
        },
        "date": 1698635084136,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 11397154219,
            "unit": "ns/op",
            "extra": "1 times\n2 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 41039480,
            "unit": "B/op",
            "extra": "1 times\n2 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 73651,
            "unit": "allocs/op",
            "extra": "1 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "37a56b1cc2e3fd50fc8a3aa2424b48c3abadd7ff",
          "message": "chore(deps): bump google.golang.org/protobuf from 1.30.0 to 1.33.0 (#89)\n\nBumps google.golang.org/protobuf from 1.30.0 to 1.33.0.\r\n\r\n\r\n[![Dependabot compatibility\r\nscore](https://dependabot-badges.githubapp.com/badges/compatibility_score?dependency-name=google.golang.org/protobuf&package-manager=go_modules&previous-version=1.30.0&new-version=1.33.0)](https://docs.github.com/en/github/managing-security-vulnerabilities/about-dependabot-security-updates#about-compatibility-scores)\r\n\r\nDependabot will resolve any conflicts with this PR as long as you don't\r\nalter it yourself. You can also trigger a rebase manually by commenting\r\n`@dependabot rebase`.\r\n\r\n[//]: # (dependabot-automerge-start)\r\n[//]: # (dependabot-automerge-end)\r\n\r\n---\r\n\r\n<details>\r\n<summary>Dependabot commands and options</summary>\r\n<br />\r\n\r\nYou can trigger Dependabot actions by commenting on this PR:\r\n- `@dependabot rebase` will rebase this PR\r\n- `@dependabot recreate` will recreate this PR, overwriting any edits\r\nthat have been made to it\r\n- `@dependabot merge` will merge this PR after your CI passes on it\r\n- `@dependabot squash and merge` will squash and merge this PR after\r\nyour CI passes on it\r\n- `@dependabot cancel merge` will cancel a previously requested merge\r\nand block automerging\r\n- `@dependabot reopen` will reopen this PR if it is closed\r\n- `@dependabot close` will close this PR and stop Dependabot recreating\r\nit. You can achieve the same result by closing it manually\r\n- `@dependabot show <dependency name> ignore conditions` will show all\r\nof the ignore conditions of the specified dependency\r\n- `@dependabot ignore this major version` will close this PR and stop\r\nDependabot creating any more for this major version (unless you reopen\r\nthe PR or upgrade to it yourself)\r\n- `@dependabot ignore this minor version` will close this PR and stop\r\nDependabot creating any more for this minor version (unless you reopen\r\nthe PR or upgrade to it yourself)\r\n- `@dependabot ignore this dependency` will close this PR and stop\r\nDependabot creating any more for this dependency (unless you reopen the\r\nPR or upgrade to it yourself)\r\nYou can disable automated security fix PRs for this repo from the\r\n[Security Alerts\r\npage](https://github.com/aws/shim-loggers-for-containerd/network/alerts).\r\n\r\n</details>\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-03-21T08:17:17-07:00",
          "tree_id": "5906b797643d30ba566c944f6750ae8565b8ada5",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/37a56b1cc2e3fd50fc8a3aa2424b48c3abadd7ff"
        },
        "date": 1711034321864,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 10275299637,
            "unit": "ns/op\t38518280 B/op\t   65765 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 10275299637,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 38518280,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 65765,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2de4d68856005881922b0c450bc067c87d2552bd",
          "message": "chore(deps): bump github.com/opencontainers/runc from 1.1.5 to 1.1.12 (#88)\n\nBumps\r\n[github.com/opencontainers/runc](https://github.com/opencontainers/runc)\r\nfrom 1.1.5 to 1.1.12.\r\n<details>\r\n<summary>Release notes</summary>\r\n<p><em>Sourced from <a\r\nhref=\"https://github.com/opencontainers/runc/releases\">github.com/opencontainers/runc's\r\nreleases</a>.</em></p>\r\n<blockquote>\r\n<h2>runc 1.1.12 -- &quot;Now you're thinking with Portals™!&quot;</h2>\r\n<p>This is the twelfth patch release in the 1.1.z release branch of\r\nrunc.\r\nIt fixes a high-severity container breakout vulnerability involving\r\nleaked file descriptors, and users are strongly encouraged to update as\r\nsoon as possible.</p>\r\n<ul>\r\n<li>\r\n<p>Fix <a\r\nhref=\"https://github.com/opencontainers/runc/security/advisories/GHSA-xr7r-f8xq-vfvv\">CVE-2024-21626</a>,\r\na container breakout attack that took advantage of\r\na file descriptor that was leaked internally within runc (but never\r\nleaked to the container process).</p>\r\n<p>In addition to fixing the leak, several strict hardening measures\r\nwere\r\nadded to ensure that future internal leaks could not be used to break\r\nout in this manner again.</p>\r\n<p>Based on our research, while no other container runtime had a similar\r\nleak, none had any of the hardening steps we've introduced (and some\r\nruntimes would not check for any file descriptors that a calling\r\nprocess may have leaked to them, allowing for container breakouts due\r\nto basic user error).</p>\r\n</li>\r\n</ul>\r\n<h3>Static Linking Notices</h3>\r\n<p>The <code>runc</code> binary distributed with this release are\r\n<em>statically linked</em> with\r\nthe following <a\r\nhref=\"https://www.gnu.org/licenses/old-licenses/lgpl-2.1.en.html\">GNU\r\nLGPL-2.1</a> licensed libraries, with <code>runc</code> acting\r\nas a &quot;work that uses the Library&quot;:</p>\r\n<ul>\r\n<li><a href=\"https://github.com/seccomp/libseccomp\">libseccomp</a></li>\r\n</ul>\r\n<p>The versions of these libraries were not modified from their upstream\r\nversions,\r\nbut in order to comply with the LGPL-2.1 (§6(a)), we have attached the\r\ncomplete source code for those libraries which (when combined with the\r\nattached\r\nrunc source code) may be used to exercise your rights under the\r\nLGPL-2.1.</p>\r\n<p>However we strongly suggest that you make use of your distribution's\r\npackages\r\nor download them from the authoritative upstream sources, especially\r\nsince\r\nthese libraries are related to the security of your containers.</p>\r\n<!-- raw HTML omitted -->\r\n<p>Thanks to all of the contributors who made this release possible:</p>\r\n<ul>\r\n<li>Aleksa Sarai <a\r\nhref=\"mailto:cyphar@cyphar.com\">cyphar@cyphar.com</a></li>\r\n<li>hang.jiang <a\r\nhref=\"mailto:hang.jiang@daocloud.io\">hang.jiang@daocloud.io</a></li>\r\n<li>lfbzhm <a\r\nhref=\"mailto:lifubang@acmcoder.com\">lifubang@acmcoder.com</a></li>\r\n</ul>\r\n<p>Signed-off-by: Aleksa Sarai <a\r\nhref=\"mailto:cyphar@cyphar.com\">cyphar@cyphar.com</a></p>\r\n<!-- raw HTML omitted -->\r\n</blockquote>\r\n<p>... (truncated)</p>\r\n</details>\r\n<details>\r\n<summary>Changelog</summary>\r\n<p><em>Sourced from <a\r\nhref=\"https://github.com/opencontainers/runc/blob/v1.1.12/CHANGELOG.md\">github.com/opencontainers/runc's\r\nchangelog</a>.</em></p>\r\n<blockquote>\r\n<h2>[1.1.12] - 2024-01-31</h2>\r\n<blockquote>\r\n<p>Now you're thinking with Portals™!</p>\r\n</blockquote>\r\n<h3>Security</h3>\r\n<ul>\r\n<li>Fix <a\r\nhref=\"https://github.com/opencontainers/runc/security/advisories/GHSA-xr7r-f8xq-vfvv\">CVE-2024-21626</a>,\r\na container breakout attack that took\r\nadvantage of a file descriptor that was leaked internally within runc\r\n(but\r\nnever leaked to the container process). In addition to fixing the leak,\r\nseveral strict hardening measures were added to ensure that future\r\ninternal\r\nleaks could not be used to break out in this manner again. Based on our\r\nresearch, while no other container runtime had a similar leak, none had\r\nany\r\nof the hardening steps we've introduced (and some runtimes would not\r\ncheck\r\nfor any file descriptors that a calling process may have leaked to them,\r\nallowing for container breakouts due to basic user error).</li>\r\n</ul>\r\n<h2>[1.1.11] - 2024-01-01</h2>\r\n<blockquote>\r\n<p>Happy New Year!</p>\r\n</blockquote>\r\n<h3>Fixed</h3>\r\n<ul>\r\n<li>Fix several issues with userns path handling. (<a\r\nhref=\"https://redirect.github.com/opencontainers/runc/issues/4122\">#4122</a>,\r\n<a\r\nhref=\"https://redirect.github.com/opencontainers/runc/issues/4124\">#4124</a>,\r\n<a\r\nhref=\"https://redirect.github.com/opencontainers/runc/issues/4134\">#4134</a>,\r\n<a\r\nhref=\"https://redirect.github.com/opencontainers/runc/issues/4144\">#4144</a>)</li>\r\n</ul>\r\n<h3>Changed</h3>\r\n<ul>\r\n<li>Support memory.peak and memory.swap.peak in cgroups v2.\r\nAdd <code>swapOnlyUsage</code> in <code>MemoryStats</code>. This field\r\nreports swap-only usage.\r\nFor cgroupv1, <code>Usage</code> and <code>Failcnt</code> are set by\r\nsubtracting memory usage\r\nfrom memory+swap usage. For cgroupv2, <code>Usage</code>,\r\n<code>Limit</code>, and <code>MaxUsage</code>\r\nare set. (<a\r\nhref=\"https://redirect.github.com/opencontainers/runc/issues/4000\">#4000</a>,\r\n<a\r\nhref=\"https://redirect.github.com/opencontainers/runc/issues/4010\">#4010</a>,\r\n<a\r\nhref=\"https://redirect.github.com/opencontainers/runc/issues/4131\">#4131</a>)</li>\r\n<li>build(deps): bump github.com/cyphar/filepath-securejoin. (<a\r\nhref=\"https://redirect.github.com/opencontainers/runc/issues/4140\">#4140</a>)</li>\r\n</ul>\r\n<h2>[1.1.10] - 2023-10-31</h2>\r\n<blockquote>\r\n<p>Śruba, przykręcona we śnie, nie zmieni sytuacji, jaka panuje na\r\njawie.</p>\r\n</blockquote>\r\n<h3>Added</h3>\r\n<ul>\r\n<li>Support for <code>hugetlb.&lt;pagesize&gt;.rsvd</code> limiting and\r\naccounting. Fixes the\r\nissue of postres failing when hugepage limits are set. (<a\r\nhref=\"https://redirect.github.com/opencontainers/runc/issues/3859\">#3859</a>,\r\n<a\r\nhref=\"https://redirect.github.com/opencontainers/runc/issues/4077\">#4077</a>)</li>\r\n</ul>\r\n<h3>Fixed</h3>\r\n<ul>\r\n<li>Fixed permissions of a newly created directories to not depend on\r\nthe value\r\nof umask in tmpcopyup feature implementation. (<a\r\nhref=\"https://redirect.github.com/opencontainers/runc/issues/3991\">#3991</a>,\r\n<a\r\nhref=\"https://redirect.github.com/opencontainers/runc/issues/4060\">#4060</a>)</li>\r\n<li>libcontainer: cgroup v1 GetStats now ignores missing\r\n<code>kmem.limit_in_bytes</code>\r\n(fixes the compatibility with Linux kernel 6.1+). (<a\r\nhref=\"https://redirect.github.com/opencontainers/runc/issues/4028\">#4028</a>)</li>\r\n</ul>\r\n<!-- raw HTML omitted -->\r\n</blockquote>\r\n<p>... (truncated)</p>\r\n</details>\r\n<details>\r\n<summary>Commits</summary>\r\n<ul>\r\n<li><a\r\nhref=\"https://github.com/opencontainers/runc/commit/51d5e94601ceffbbd85688df1c928ecccbfa4685\"><code>51d5e94</code></a>\r\nVERSION: release 1.1.12</li>\r\n<li><a\r\nhref=\"https://github.com/opencontainers/runc/commit/2a4ed3e75b9e80d93d1836a9c4c1ebfa2b78870e\"><code>2a4ed3e</code></a>\r\nmerge 1.1-ghsa-xr7r-f8xq-vfvv into release-1.1</li>\r\n<li><a\r\nhref=\"https://github.com/opencontainers/runc/commit/e9665f4d606b64bf9c4652ab2510da368bfbd951\"><code>e9665f4</code></a>\r\ninit: don't special-case logrus fds</li>\r\n<li><a\r\nhref=\"https://github.com/opencontainers/runc/commit/683ad2ff3b01fb142ece7a8b3829de17150cf688\"><code>683ad2f</code></a>\r\nlibcontainer: mark all non-stdio fds O_CLOEXEC before spawning init</li>\r\n<li><a\r\nhref=\"https://github.com/opencontainers/runc/commit/b6633f48a8c970433737b9be5bfe4f25d58a5aa7\"><code>b6633f4</code></a>\r\ncgroup: plug leaks of /sys/fs/cgroup handle</li>\r\n<li><a\r\nhref=\"https://github.com/opencontainers/runc/commit/284ba3057e428f8d6c7afcc3b0ac752e525957df\"><code>284ba30</code></a>\r\ninit: close internal fds before execve</li>\r\n<li><a\r\nhref=\"https://github.com/opencontainers/runc/commit/fbe3eed1e568a376f371d2ced1b4ac16b7d7adde\"><code>fbe3eed</code></a>\r\nsetns init: do explicit lookup of execve argument early</li>\r\n<li><a\r\nhref=\"https://github.com/opencontainers/runc/commit/0994249a5ec4e363bfcf9af58a87a722e9a3a31b\"><code>0994249</code></a>\r\ninit: verify after chdir that cwd is inside the container</li>\r\n<li><a\r\nhref=\"https://github.com/opencontainers/runc/commit/506552a88bd3455e80a9b3829568e94ec0160309\"><code>506552a</code></a>\r\nFix File to Close</li>\r\n<li><a\r\nhref=\"https://github.com/opencontainers/runc/commit/099ff69336840fecf3fc0ab13aab4c3aded640c3\"><code>099ff69</code></a>\r\nmerge <a\r\nhref=\"https://redirect.github.com/opencontainers/runc/issues/4177\">#4177</a>\r\ninto opencontainers/runc:release-1.1</li>\r\n<li>Additional commits viewable in <a\r\nhref=\"https://github.com/opencontainers/runc/compare/v1.1.5...v1.1.12\">compare\r\nview</a></li>\r\n</ul>\r\n</details>\r\n<br />\r\n\r\n\r\n[![Dependabot compatibility\r\nscore](https://dependabot-badges.githubapp.com/badges/compatibility_score?dependency-name=github.com/opencontainers/runc&package-manager=go_modules&previous-version=1.1.5&new-version=1.1.12)](https://docs.github.com/en/github/managing-security-vulnerabilities/about-dependabot-security-updates#about-compatibility-scores)\r\n\r\nYou can trigger a rebase of this PR by commenting `@dependabot rebase`.\r\n\r\n[//]: # (dependabot-automerge-start)\r\n[//]: # (dependabot-automerge-end)\r\n\r\n---\r\n\r\n<details>\r\n<summary>Dependabot commands and options</summary>\r\n<br />\r\n\r\nYou can trigger Dependabot actions by commenting on this PR:\r\n- `@dependabot rebase` will rebase this PR\r\n- `@dependabot recreate` will recreate this PR, overwriting any edits\r\nthat have been made to it\r\n- `@dependabot merge` will merge this PR after your CI passes on it\r\n- `@dependabot squash and merge` will squash and merge this PR after\r\nyour CI passes on it\r\n- `@dependabot cancel merge` will cancel a previously requested merge\r\nand block automerging\r\n- `@dependabot reopen` will reopen this PR if it is closed\r\n- `@dependabot close` will close this PR and stop Dependabot recreating\r\nit. You can achieve the same result by closing it manually\r\n- `@dependabot show <dependency name> ignore conditions` will show all\r\nof the ignore conditions of the specified dependency\r\n- `@dependabot ignore this major version` will close this PR and stop\r\nDependabot creating any more for this major version (unless you reopen\r\nthe PR or upgrade to it yourself)\r\n- `@dependabot ignore this minor version` will close this PR and stop\r\nDependabot creating any more for this minor version (unless you reopen\r\nthe PR or upgrade to it yourself)\r\n- `@dependabot ignore this dependency` will close this PR and stop\r\nDependabot creating any more for this dependency (unless you reopen the\r\nPR or upgrade to it yourself)\r\nYou can disable automated security fix PRs for this repo from the\r\n[Security Alerts\r\npage](https://github.com/aws/shim-loggers-for-containerd/network/alerts).\r\n\r\n</details>\r\n\r\n> **Note**\r\n> Automatic rebases have been disabled on this pull request as it has\r\nbeen open for over 30 days.\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-03-21T08:24:42-07:00",
          "tree_id": "07495f9e35ce152564782912196d7381f22c6472",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/2de4d68856005881922b0c450bc067c87d2552bd"
        },
        "date": 1711034771520,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 9231394171,
            "unit": "ns/op\t39847400 B/op\t   65633 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 9231394171,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 39847400,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 65633,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d4df5dd67316689b02ca909baa796a5ba7dac30d",
          "message": "chore(deps): bump github.com/containerd/containerd from 1.6.18 to 1.6.26 (#87)\n\nBumps\r\n[github.com/containerd/containerd](https://github.com/containerd/containerd)\r\nfrom 1.6.18 to 1.6.26.\r\n<details>\r\n<summary>Release notes</summary>\r\n<p><em>Sourced from <a\r\nhref=\"https://github.com/containerd/containerd/releases\">github.com/containerd/containerd's\r\nreleases</a>.</em></p>\r\n<blockquote>\r\n<h2>containerd 1.6.26</h2>\r\n<p>Welcome to the v1.6.26 release of containerd!</p>\r\n<p>The twenty-sixth patch release for containerd 1.6 contains various\r\nfixes and updates.</p>\r\n<h3>Notable Updates</h3>\r\n<ul>\r\n<li><strong>Fix windows default path overwrite issue</strong> (<a\r\nhref=\"https://redirect.github.com/containerd/containerd/pull/9441\">#9441</a>)</li>\r\n<li><strong>Update push to inherit distribution sources from\r\nparent</strong> (<a\r\nhref=\"https://redirect.github.com/containerd/containerd/pull/9453\">#9453</a>)</li>\r\n<li><strong>Mask <code>/sys/devices/virtual/powercap</code> path in\r\nruntime spec and deny in default apparmor profile</strong> (<a\r\nhref=\"https://github.com/containerd/containerd/security/advisories/GHSA-7ww5-4wqc-m92c\">GHSA-7ww5-4wqc-m92c</a>)</li>\r\n</ul>\r\n<h3>Deprecation Warnings</h3>\r\n<ul>\r\n<li><strong>Emit deprecation warning for AUFS snapshotter usage</strong>\r\n(<a\r\nhref=\"https://redirect.github.com/containerd/containerd/pull/9448\">#9448</a>)</li>\r\n<li><strong>Emit deprecation warning for v1 runtime usage</strong> (<a\r\nhref=\"https://redirect.github.com/containerd/containerd/pull/9468\">#9468</a>)</li>\r\n<li><strong>Emit deprecation warning for CRI v1alpha1 usage</strong> (<a\r\nhref=\"https://redirect.github.com/containerd/containerd/pull/9468\">#9468</a>)</li>\r\n</ul>\r\n<p>See the changelog for complete list of changes</p>\r\n<p>Please try out the release binaries and report any issues at\r\n<a\r\nhref=\"https://github.com/containerd/containerd/issues\">https://github.com/containerd/containerd/issues</a>.</p>\r\n<h3>Contributors</h3>\r\n<ul>\r\n<li>Samuel Karp</li>\r\n<li>Derek McGowan</li>\r\n<li>Kohei Tokunaga</li>\r\n<li>Phil Estes</li>\r\n<li>Bjorn Neergaard</li>\r\n<li>Sebastiaan van Stijn</li>\r\n<li>Brian Goff</li>\r\n<li>Charity Kathure</li>\r\n<li>Kazuyoshi Kato</li>\r\n<li>Milas Bowman</li>\r\n<li>Wei Fu</li>\r\n<li>ruiwen-zhao</li>\r\n</ul>\r\n<h3>Changes</h3>\r\n<!-- raw HTML omitted -->\r\n<ul>\r\n<li>[release/1.6] Prepare release notes for v1.6.26 (<a\r\nhref=\"https://redirect.github.com/containerd/containerd/pull/9490\">#9490</a>)\r\n<ul>\r\n<li><a\r\nhref=\"https://github.com/containerd/containerd/commit/ac5c5d3e03ab3c5b8103a1c0bd9931389f7a8fcf\"><code>ac5c5d3e0</code></a>\r\nPrepare release notes for v1.6.26</li>\r\n</ul>\r\n</li>\r\n<li>Github Security Advisory <a\r\nhref=\"https://github.com/containerd/containerd/security/advisories/GHSA-7ww5-4wqc-m92c\">GHSA-7ww5-4wqc-m92c</a>\r\n<ul>\r\n<li><a\r\nhref=\"https://github.com/containerd/containerd/commit/02f07fe1994a3ddda3626c1ede2e32bc82b8e426\"><code>02f07fe19</code></a>\r\ncontrib/apparmor: deny /sys/devices/virtual/powercap</li>\r\n<li><a\r\nhref=\"https://github.com/containerd/containerd/commit/c94577e78d2924ddeb90d1601e31b50ee3acac48\"><code>c94577e78</code></a>\r\noci/spec: deny /sys/devices/virtual/powercap</li>\r\n</ul>\r\n</li>\r\n<li>[release/1.6] update to go1.20.12, test go1.21.5 (<a\r\nhref=\"https://redirect.github.com/containerd/containerd/pull/9472\">#9472</a>)\r\n<ul>\r\n<li><a\r\nhref=\"https://github.com/containerd/containerd/commit/7cbdfc92ef38f789f1a2773fa6fac405d361a6cc\"><code>7cbdfc92e</code></a>\r\nupdate to go1.20.12, test go1.21.5</li>\r\n<li><a\r\nhref=\"https://github.com/containerd/containerd/commit/024b1cce6b27f10e00bb9bde33a5fe9563545f8d\"><code>024b1cce6</code></a>\r\nupdate to go1.20.11, test go1.21.4</li>\r\n</ul>\r\n</li>\r\n<li>[release/1.6] Add cri-api v1alpha2 usage warning to all api calls\r\n(<a\r\nhref=\"https://redirect.github.com/containerd/containerd/pull/9484\">#9484</a>)</li>\r\n</ul>\r\n<!-- raw HTML omitted -->\r\n</blockquote>\r\n<p>... (truncated)</p>\r\n</details>\r\n<details>\r\n<summary>Commits</summary>\r\n<ul>\r\n<li><a\r\nhref=\"https://github.com/containerd/containerd/commit/3dd1e886e55dd695541fdcd67420c2888645a495\"><code>3dd1e88</code></a>\r\nMerge pull request <a\r\nhref=\"https://redirect.github.com/containerd/containerd/issues/9490\">#9490</a>\r\nfrom dmcgowan/prepare-1.6.26</li>\r\n<li><a\r\nhref=\"https://github.com/containerd/containerd/commit/746b910f05855c8bfdb4415a1c0f958b234910e5\"><code>746b910</code></a>\r\nMerge pull request from GHSA-7ww5-4wqc-m92c</li>\r\n<li><a\r\nhref=\"https://github.com/containerd/containerd/commit/ac5c5d3e03ab3c5b8103a1c0bd9931389f7a8fcf\"><code>ac5c5d3</code></a>\r\nPrepare release notes for v1.6.26</li>\r\n<li><a\r\nhref=\"https://github.com/containerd/containerd/commit/e7ca005043f6974536c3f8e0da42f93b5bdc2879\"><code>e7ca005</code></a>\r\nMerge pull request <a\r\nhref=\"https://redirect.github.com/containerd/containerd/issues/9472\">#9472</a>\r\nfrom thaJeztah/1.6_update_golang_1.20.12</li>\r\n<li><a\r\nhref=\"https://github.com/containerd/containerd/commit/7cbdfc92ef38f789f1a2773fa6fac405d361a6cc\"><code>7cbdfc9</code></a>\r\nupdate to go1.20.12, test go1.21.5</li>\r\n<li><a\r\nhref=\"https://github.com/containerd/containerd/commit/024b1cce6b27f10e00bb9bde33a5fe9563545f8d\"><code>024b1cc</code></a>\r\nupdate to go1.20.11, test go1.21.4</li>\r\n<li><a\r\nhref=\"https://github.com/containerd/containerd/commit/2e404598e7da93f4ad8b13bb6119441a5e3c83b0\"><code>2e40459</code></a>\r\nMerge pull request <a\r\nhref=\"https://redirect.github.com/containerd/containerd/issues/9484\">#9484</a>\r\nfrom ruiwen-zhao/cri-api-warning-1.6</li>\r\n<li><a\r\nhref=\"https://github.com/containerd/containerd/commit/64e56bfde95828660971673d20952f275cc2c0ba\"><code>64e56bf</code></a>\r\nAdd cri-api v1alpha2 usage warning to all api calls</li>\r\n<li><a\r\nhref=\"https://github.com/containerd/containerd/commit/c566b7d46668de23d2881eb86ce1b76ca23c8a75\"><code>c566b7d</code></a>\r\nMerge pull request <a\r\nhref=\"https://redirect.github.com/containerd/containerd/issues/9468\">#9468</a>\r\nfrom samuelkarp/deprecation-warning-runtime-1.6</li>\r\n<li><a\r\nhref=\"https://github.com/containerd/containerd/commit/efefd3bf334b5df0e97bff0be61ba906a9b3b528\"><code>efefd3b</code></a>\r\ntasks: emit warning for runc v1 runtime</li>\r\n<li>Additional commits viewable in <a\r\nhref=\"https://github.com/containerd/containerd/compare/v1.6.18...v1.6.26\">compare\r\nview</a></li>\r\n</ul>\r\n</details>\r\n<br />\r\n\r\n\r\n[![Dependabot compatibility\r\nscore](https://dependabot-badges.githubapp.com/badges/compatibility_score?dependency-name=github.com/containerd/containerd&package-manager=go_modules&previous-version=1.6.18&new-version=1.6.26)](https://docs.github.com/en/github/managing-security-vulnerabilities/about-dependabot-security-updates#about-compatibility-scores)\r\n\r\nYou can trigger a rebase of this PR by commenting `@dependabot rebase`.\r\n\r\n[//]: # (dependabot-automerge-start)\r\n[//]: # (dependabot-automerge-end)\r\n\r\n---\r\n\r\n<details>\r\n<summary>Dependabot commands and options</summary>\r\n<br />\r\n\r\nYou can trigger Dependabot actions by commenting on this PR:\r\n- `@dependabot rebase` will rebase this PR\r\n- `@dependabot recreate` will recreate this PR, overwriting any edits\r\nthat have been made to it\r\n- `@dependabot merge` will merge this PR after your CI passes on it\r\n- `@dependabot squash and merge` will squash and merge this PR after\r\nyour CI passes on it\r\n- `@dependabot cancel merge` will cancel a previously requested merge\r\nand block automerging\r\n- `@dependabot reopen` will reopen this PR if it is closed\r\n- `@dependabot close` will close this PR and stop Dependabot recreating\r\nit. You can achieve the same result by closing it manually\r\n- `@dependabot show <dependency name> ignore conditions` will show all\r\nof the ignore conditions of the specified dependency\r\n- `@dependabot ignore this major version` will close this PR and stop\r\nDependabot creating any more for this major version (unless you reopen\r\nthe PR or upgrade to it yourself)\r\n- `@dependabot ignore this minor version` will close this PR and stop\r\nDependabot creating any more for this minor version (unless you reopen\r\nthe PR or upgrade to it yourself)\r\n- `@dependabot ignore this dependency` will close this PR and stop\r\nDependabot creating any more for this dependency (unless you reopen the\r\nPR or upgrade to it yourself)\r\nYou can disable automated security fix PRs for this repo from the\r\n[Security Alerts\r\npage](https://github.com/aws/shim-loggers-for-containerd/network/alerts).\r\n\r\n</details>\r\n\r\n> **Note**\r\n> Automatic rebases have been disabled on this pull request as it has\r\nbeen open for over 30 days.\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-03-21T08:35:38-07:00",
          "tree_id": "6fbea479e21f5df4ff2b8f4ea39099c741b37d7a",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/d4df5dd67316689b02ca909baa796a5ba7dac30d"
        },
        "date": 1711035411303,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 7959239008,
            "unit": "ns/op\t41935824 B/op\t   65966 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 7959239008,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 41935824,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 65966,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b50076ae1eacfd4d57f7111cb180460cddd010cc",
          "message": "chore: add dependabot config (#67)\n\n*Issue #, if available:*\r\nN/A\r\n\r\n*Description of changes:*\r\nThis PR adds explicit configuration for dependabot for Go dependency and\r\nGitHub Actions dependency updates\r\n\r\nBy submitting this pull request, I confirm that you can use, modify,\r\ncopy, and redistribute this contribution, under the terms of your\r\nchoice.\r\n\r\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-03-22T22:30:12-07:00",
          "tree_id": "17b1dbaaef5575fbcb0d4de860e44ba7e547cc74",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/b50076ae1eacfd4d57f7111cb180460cddd010cc"
        },
        "date": 1711171881591,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 7970162327,
            "unit": "ns/op\t40717440 B/op\t   65865 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 7970162327,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 40717440,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 65865,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "617b48d51a60ef781fcbb3448dd263841a4779d1",
          "message": "chore(deps): bump actions/checkout from 3 to 4\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 3 to 4.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v3...v4)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-03-22T22:38:40-07:00",
          "tree_id": "778fb30d0760fb0d371260672b951bf4764666b6",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/617b48d51a60ef781fcbb3448dd263841a4779d1"
        },
        "date": 1711172388233,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 7877378518,
            "unit": "ns/op\t40794608 B/op\t   66008 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 7877378518,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 40794608,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 66008,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "b2117287609243c3254d72c7ae0711f546a22e59",
          "message": "chore(deps): bump golangci/golangci-lint-action from 3 to 4\n\nBumps [golangci/golangci-lint-action](https://github.com/golangci/golangci-lint-action) from 3 to 4.\n- [Release notes](https://github.com/golangci/golangci-lint-action/releases)\n- [Commits](https://github.com/golangci/golangci-lint-action/compare/v3...v4)\n\n---\nupdated-dependencies:\n- dependency-name: golangci/golangci-lint-action\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-03-22T22:40:20-07:00",
          "tree_id": "57136a13e94f53e0cca574b28a4601e91875affc",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/b2117287609243c3254d72c7ae0711f546a22e59"
        },
        "date": 1711172485498,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8048253184,
            "unit": "ns/op\t40736784 B/op\t   65896 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8048253184,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 40736784,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 65896,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "5bc6a14b00c95d5b8032e9d54ddc1cdc6df36018",
          "message": "chore(deps): bump github.com/google/uuid from 1.3.0 to 1.6.0\n\nBumps [github.com/google/uuid](https://github.com/google/uuid) from 1.3.0 to 1.6.0.\n- [Release notes](https://github.com/google/uuid/releases)\n- [Changelog](https://github.com/google/uuid/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/google/uuid/compare/v1.3.0...v1.6.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/google/uuid\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-03-22T22:41:10-07:00",
          "tree_id": "3128b1ba1638da2439cb1d2c728488b19338a5b4",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/5bc6a14b00c95d5b8032e9d54ddc1cdc6df36018"
        },
        "date": 1711172541209,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8366415690,
            "unit": "ns/op\t40968592 B/op\t   66105 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8366415690,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 40968592,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 66105,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "b5d843d6d275e77c25e7ffcd34e03df89ee6e067",
          "message": "chore(deps): bump github.com/aws/smithy-go from 1.14.2 to 1.20.1\n\nBumps [github.com/aws/smithy-go](https://github.com/aws/smithy-go) from 1.14.2 to 1.20.1.\n- [Release notes](https://github.com/aws/smithy-go/releases)\n- [Changelog](https://github.com/aws/smithy-go/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/aws/smithy-go/compare/v1.14.2...v1.20.1)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/smithy-go\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-03-22T22:42:15-07:00",
          "tree_id": "fc4a5bf3ad11b37c44cb1d7b8fab673742f80135",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/b5d843d6d275e77c25e7ffcd34e03df89ee6e067"
        },
        "date": 1711172603469,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 7906131736,
            "unit": "ns/op\t41697832 B/op\t   66025 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 7906131736,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 41697832,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 66025,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "f1187b86483699457255ecafe8d651079d1752df",
          "message": "chore(deps): bump actions/setup-go from 4 to 5\n\nBumps [actions/setup-go](https://github.com/actions/setup-go) from 4 to 5.\n- [Release notes](https://github.com/actions/setup-go/releases)\n- [Commits](https://github.com/actions/setup-go/compare/v4...v5)\n\n---\nupdated-dependencies:\n- dependency-name: actions/setup-go\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-03-22T22:43:25-07:00",
          "tree_id": "d6861be9181ee5d5f0cdf1058632619031d20a82",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/f1187b86483699457255ecafe8d651079d1752df"
        },
        "date": 1711172674551,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8108303369,
            "unit": "ns/op\t41865368 B/op\t   65897 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8108303369,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 41865368,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 65897,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "8d6879748f8c6dd3c0baccdd200afaa815c6283e",
          "message": "chore(deps): bump github.com/onsi/gomega from 1.27.8 to 1.32.0\n\nBumps [github.com/onsi/gomega](https://github.com/onsi/gomega) from 1.27.8 to 1.32.0.\n- [Release notes](https://github.com/onsi/gomega/releases)\n- [Changelog](https://github.com/onsi/gomega/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/onsi/gomega/compare/v1.27.8...v1.32.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/onsi/gomega\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-03-22T22:47:11-07:00",
          "tree_id": "73e861aa5067bbb8e0abf162a901d0dc38b35e2f",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/8d6879748f8c6dd3c0baccdd200afaa815c6283e"
        },
        "date": 1711172896862,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 7954205759,
            "unit": "ns/op\t41902152 B/op\t   65917 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 7954205759,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 41902152,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 65917,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "373cb3f7e5d293239f45317b783a30c64444c9e3",
          "message": "chore(deps): bump github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs\n\nBumps [github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs](https://github.com/aws/aws-sdk-go-v2) from 1.23.5 to 1.35.0.\n- [Release notes](https://github.com/aws/aws-sdk-go-v2/releases)\n- [Changelog](https://github.com/aws/aws-sdk-go-v2/blob/service/s3/v1.35.0/CHANGELOG.md)\n- [Commits](https://github.com/aws/aws-sdk-go-v2/compare/v1.23.5...service/s3/v1.35.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-03-22T22:48:09-07:00",
          "tree_id": "e4732d594279db86d3de54c19c8a2ffdfb1b9857",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/373cb3f7e5d293239f45317b783a30c64444c9e3"
        },
        "date": 1711172962132,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 7909915314,
            "unit": "ns/op\t41758808 B/op\t   65967 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 7909915314,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 41758808,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 65967,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "dea99cfffc7145ea49bab351d3f1e37654bd2a4d",
          "message": "chore(deps): bump github.com/aws/aws-sdk-go-v2/config\n\nBumps [github.com/aws/aws-sdk-go-v2/config](https://github.com/aws/aws-sdk-go-v2) from 1.18.39 to 1.27.9.\n- [Release notes](https://github.com/aws/aws-sdk-go-v2/releases)\n- [Commits](https://github.com/aws/aws-sdk-go-v2/compare/config/v1.18.39...config/v1.27.9)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/aws-sdk-go-v2/config\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-03-22T22:53:28-07:00",
          "tree_id": "78f2539cb94fa772ff35104173dbcd7de8518a1e",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/dea99cfffc7145ea49bab351d3f1e37654bd2a4d"
        },
        "date": 1711173283641,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8228953794,
            "unit": "ns/op\t41139672 B/op\t   67263 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8228953794,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 41139672,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 67263,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "d831847f9140b8fdf3b6517ce9f4493c3cedb5bc",
          "message": "chore(deps): bump github.com/stretchr/testify from 1.8.4 to 1.9.0\n\nBumps [github.com/stretchr/testify](https://github.com/stretchr/testify) from 1.8.4 to 1.9.0.\n- [Release notes](https://github.com/stretchr/testify/releases)\n- [Commits](https://github.com/stretchr/testify/compare/v1.8.4...v1.9.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/stretchr/testify\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-03-25T08:32:47-07:00",
          "tree_id": "92d7d31cbdb0ce5f635e190ee74887126a6eb029",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/d831847f9140b8fdf3b6517ce9f4493c3cedb5bc"
        },
        "date": 1711380845843,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8532989451,
            "unit": "ns/op\t40108384 B/op\t   65972 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8532989451,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 40108384,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 65972,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "41ac43af025ff6922e1f3d3ea22b018cba52cb9c",
          "message": "chore(deps): bump github.com/docker/go-units from 0.4.0 to 0.5.0\n\nBumps [github.com/docker/go-units](https://github.com/docker/go-units) from 0.4.0 to 0.5.0.\n- [Commits](https://github.com/docker/go-units/compare/v0.4.0...v0.5.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/docker/go-units\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-03-25T08:36:51-07:00",
          "tree_id": "231add9f27fd85c86a8585f8795f0e0eaeb2960b",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/41ac43af025ff6922e1f3d3ea22b018cba52cb9c"
        },
        "date": 1711381088098,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8490940599,
            "unit": "ns/op\t41814000 B/op\t   66124 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8490940599,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 41814000,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 66124,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "33da11705e72e30ecd7f47cf601cd1f65864e2ae",
          "message": "chore(deps): bump golang.org/x/sync from 0.5.0 to 0.6.0\n\nBumps [golang.org/x/sync](https://github.com/golang/sync) from 0.5.0 to 0.6.0.\n- [Commits](https://github.com/golang/sync/compare/v0.5.0...v0.6.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/sync\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-03-25T08:38:20-07:00",
          "tree_id": "acb27b3f9365ddf4199d78c56e8850f7d97a02ff",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/33da11705e72e30ecd7f47cf601cd1f65864e2ae"
        },
        "date": 1711381180970,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8111898017,
            "unit": "ns/op\t42784072 B/op\t   66004 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8111898017,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 42784072,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 66004,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "f594421443abecb3f1ea0431a6eb6f41a47fc89f",
          "message": "chore(deps): bump github.com/spf13/viper from 1.4.0 to 1.18.2\n\nBumps [github.com/spf13/viper](https://github.com/spf13/viper) from 1.4.0 to 1.18.2.\n- [Release notes](https://github.com/spf13/viper/releases)\n- [Commits](https://github.com/spf13/viper/compare/v1.4.0...v1.18.2)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/spf13/viper\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-03-25T08:43:43-07:00",
          "tree_id": "12428fc1d4b04cbeff5d7a5cd1fd73524cac9f46",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/f594421443abecb3f1ea0431a6eb6f41a47fc89f"
        },
        "date": 1711381498261,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8230354935,
            "unit": "ns/op\t41650800 B/op\t   67403 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8230354935,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 41650800,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 67403,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "32d47fd081d635894ad04b61a26686e56f7a049a",
          "message": "chore(deps): bump github.com/containerd/containerd from 1.6.26 to 1.7.14\n\nBumps [github.com/containerd/containerd](https://github.com/containerd/containerd) from 1.6.26 to 1.7.14.\n- [Release notes](https://github.com/containerd/containerd/releases)\n- [Changelog](https://github.com/containerd/containerd/blob/main/RELEASES.md)\n- [Commits](https://github.com/containerd/containerd/compare/v1.6.26...v1.7.14)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/containerd/containerd\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-03-25T11:29:35-07:00",
          "tree_id": "a50376464b94269358c6cc773273b44d07e40eb1",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/32d47fd081d635894ad04b61a26686e56f7a049a"
        },
        "date": 1711391453350,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8604298605,
            "unit": "ns/op\t38924448 B/op\t   66898 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8604298605,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 38924448,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 66898,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "c2abf736e1c938fb6c22ccd9f08dbe270752b4b3",
          "message": "docs: add badges to readme\n\nThis change adds badges to readme for Go packaging, CI status, and\nstatic link to benchmarks website.\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-03-27T16:23:22-07:00",
          "tree_id": "e6fa9b4a8bcd79d9a3d9820afd86360729c2658a",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/c2abf736e1c938fb6c22ccd9f08dbe270752b4b3"
        },
        "date": 1711581871954,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 7771681218,
            "unit": "ns/op\t40723464 B/op\t   66917 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 7771681218,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 40723464,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 66917,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "df3f0319967f4f809d9499ef0d85b61c767eaefa",
          "message": "ci: fix local prefix for goimports\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-03-27T16:23:48-07:00",
          "tree_id": "2bb1ad84ad2565965a3d40e01901c39b289db8d1",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/df3f0319967f4f809d9499ef0d85b61c767eaefa"
        },
        "date": 1711581901473,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8304756746,
            "unit": "ns/op\t39402720 B/op\t   66940 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8304756746,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 39402720,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 66940,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "36f3d4a305d340c489e8df3c010338d23a360ed3",
          "message": "chore: add codeowners\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2024-03-27T16:24:06-07:00",
          "tree_id": "f2c6cf40203a950f22bd848a64f32cbb799772a5",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/36f3d4a305d340c489e8df3c010338d23a360ed3"
        },
        "date": 1711581914781,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 7808941217,
            "unit": "ns/op\t39731152 B/op\t   66856 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 7808941217,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 39731152,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 66856,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "a072fe5738b712e86e606ea06c098bdf474519c8",
          "message": "chore(deps): bump github.com/aws/smithy-go from 1.20.1 to 1.20.2\n\nBumps [github.com/aws/smithy-go](https://github.com/aws/smithy-go) from 1.20.1 to 1.20.2.\n- [Release notes](https://github.com/aws/smithy-go/releases)\n- [Changelog](https://github.com/aws/smithy-go/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/aws/smithy-go/compare/v1.20.1...v1.20.2)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/smithy-go\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-03-31T21:39:32-07:00",
          "tree_id": "bdd0db13d41beca0be6ef0cd2c16a92672aaddab",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/a072fe5738b712e86e606ea06c098bdf474519c8"
        },
        "date": 1711946442705,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 7900494393,
            "unit": "ns/op\t40677264 B/op\t   66840 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 7900494393,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 40677264,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 66840,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "0bf1c0a61de41f42ee2190a66ef64d09c2b5c833",
          "message": "chore(deps): bump github.com/aws/aws-sdk-go-v2 from 1.26.0 to 1.26.1\n\nBumps [github.com/aws/aws-sdk-go-v2](https://github.com/aws/aws-sdk-go-v2) from 1.26.0 to 1.26.1.\n- [Release notes](https://github.com/aws/aws-sdk-go-v2/releases)\n- [Commits](https://github.com/aws/aws-sdk-go-v2/compare/v1.26.0...v1.26.1)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/aws-sdk-go-v2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-04-01T07:06:45-07:00",
          "tree_id": "9b0fa2c829da552577e64f02bc63b9e5e945d54a",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/0bf1c0a61de41f42ee2190a66ef64d09c2b5c833"
        },
        "date": 1711980487613,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8682449128,
            "unit": "ns/op\t38636128 B/op\t   68734 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8682449128,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 38636128,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 68734,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "3627b0ea695c8c2f1a02defd66b30f3b892b259e",
          "message": "chore(deps): bump github.com/onsi/ginkgo/v2 from 2.15.0 to 2.17.1\n\nBumps [github.com/onsi/ginkgo/v2](https://github.com/onsi/ginkgo) from 2.15.0 to 2.17.1.\n- [Release notes](https://github.com/onsi/ginkgo/releases)\n- [Changelog](https://github.com/onsi/ginkgo/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/onsi/ginkgo/compare/v2.15.0...v2.17.1)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/onsi/ginkgo/v2\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-04-01T07:10:10-07:00",
          "tree_id": "cdf83b9ce58da3a77708d48650bc9be3daf750df",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/3627b0ea695c8c2f1a02defd66b30f3b892b259e"
        },
        "date": 1711980678493,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 7960532873,
            "unit": "ns/op\t41258856 B/op\t   66910 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 7960532873,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 41258856,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 66910,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "dd49a29d6d23217f76373366aa6ccc96006281de",
          "message": "chore(deps): bump github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs\n\nBumps [github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs](https://github.com/aws/aws-sdk-go-v2) from 1.35.0 to 1.35.1.\n- [Release notes](https://github.com/aws/aws-sdk-go-v2/releases)\n- [Changelog](https://github.com/aws/aws-sdk-go-v2/blob/service/ec2/v1.35.1/CHANGELOG.md)\n- [Commits](https://github.com/aws/aws-sdk-go-v2/compare/service/s3/v1.35.0...service/ec2/v1.35.1)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-04-01T07:23:27-07:00",
          "tree_id": "5af58f68a0b3250ebf522bfe73828c11e813aefc",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/dd49a29d6d23217f76373366aa6ccc96006281de"
        },
        "date": 1711981477691,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 7868221199,
            "unit": "ns/op\t39810760 B/op\t   66690 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 7868221199,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 39810760,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 66690,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "4fad36e384e497b0fe3edcebba4c5796aa27b466",
          "message": "chore(deps): bump golang.org/x/sync from 0.6.0 to 0.7.0\n\nBumps [golang.org/x/sync](https://github.com/golang/sync) from 0.6.0 to 0.7.0.\n- [Commits](https://github.com/golang/sync/compare/v0.6.0...v0.7.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/sync\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-04-09T08:46:16-07:00",
          "tree_id": "0ef877e9e94cad14f70cf8fb6874365e1a15e7c1",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/4fad36e384e497b0fe3edcebba4c5796aa27b466"
        },
        "date": 1712677650799,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8322971158,
            "unit": "ns/op\t38634632 B/op\t   67886 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8322971158,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 38634632,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 67886,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "5e90630dbc35272ab21e353127748bb1cb84a9af",
          "message": "chore(deps): bump github.com/aws/aws-sdk-go-v2/config\n\nBumps [github.com/aws/aws-sdk-go-v2/config](https://github.com/aws/aws-sdk-go-v2) from 1.27.9 to 1.27.11.\n- [Release notes](https://github.com/aws/aws-sdk-go-v2/releases)\n- [Commits](https://github.com/aws/aws-sdk-go-v2/compare/config/v1.27.9...config/v1.27.11)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/aws-sdk-go-v2/config\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-04-09T08:46:43-07:00",
          "tree_id": "28b7228c9113e3dd9421ca2775e36b24d02a42ff",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/5e90630dbc35272ab21e353127748bb1cb84a9af"
        },
        "date": 1712677682563,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 7933600658,
            "unit": "ns/op\t40015016 B/op\t   66838 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 7933600658,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 40015016,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 66838,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "0aa34935356e57ad1445569903789b09b5394e63",
          "message": "chore(deps): bump github.com/containerd/containerd from 1.7.14 to 1.7.15\n\nBumps [github.com/containerd/containerd](https://github.com/containerd/containerd) from 1.7.14 to 1.7.15.\n- [Release notes](https://github.com/containerd/containerd/releases)\n- [Changelog](https://github.com/containerd/containerd/blob/main/RELEASES.md)\n- [Commits](https://github.com/containerd/containerd/compare/v1.7.14...v1.7.15)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/containerd/containerd\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-04-09T09:00:51-07:00",
          "tree_id": "7751f69033ac5657b291f06eb9d9f2ba316d69fc",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/0aa34935356e57ad1445569903789b09b5394e63"
        },
        "date": 1712678525196,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8275365303,
            "unit": "ns/op\t39855576 B/op\t   68474 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8275365303,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 39855576,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 68474,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "xingzhen@amazon.com",
            "name": "Xing Zheng",
            "username": "xxx0624"
          },
          "committer": {
            "email": "xingzheng.cs@gmail.com",
            "name": "xingzhen",
            "username": "xxx0624"
          },
          "distinct": true,
          "id": "fc09d8a0fee018b8776658b19aac24e7bc659ca0",
          "message": "Update one comment",
          "timestamp": "2024-04-10T15:13:57-07:00",
          "tree_id": "6ed1fdc4fdf0fb272c2af9987aad8e742c54a990",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/fc09d8a0fee018b8776658b19aac24e7bc659ca0"
        },
        "date": 1712787311931,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8236954515,
            "unit": "ns/op\t38369616 B/op\t   66931 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8236954515,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 38369616,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 66931,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "0c97b4bc93d689760501b25cfd3277e457231f79",
          "message": "chore(deps): bump golangci/golangci-lint-action from 4 to 5\n\nBumps [golangci/golangci-lint-action](https://github.com/golangci/golangci-lint-action) from 4 to 5.\n- [Release notes](https://github.com/golangci/golangci-lint-action/releases)\n- [Commits](https://github.com/golangci/golangci-lint-action/compare/v4...v5)\n\n---\nupdated-dependencies:\n- dependency-name: golangci/golangci-lint-action\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-04-26T09:11:36-07:00",
          "tree_id": "57bd0247d5c0fac66f4bc0a8b806cacf54e69285",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/0c97b4bc93d689760501b25cfd3277e457231f79"
        },
        "date": 1714147972527,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8670298078,
            "unit": "ns/op\t38504128 B/op\t   67588 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8670298078,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 38504128,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 67588,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "3d0821c778b68d72f1fe699496ffe1b0015686e5",
          "message": "chore(deps): bump golang.org/x/net from 0.20.0 to 0.23.0\n\nBumps [golang.org/x/net](https://github.com/golang/net) from 0.20.0 to 0.23.0.\n- [Commits](https://github.com/golang/net/compare/v0.20.0...v0.23.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/net\n  dependency-type: indirect\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-04-26T09:12:06-07:00",
          "tree_id": "b39b75bda005c504a6d20f4c351221de22c5a4c3",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/3d0821c778b68d72f1fe699496ffe1b0015686e5"
        },
        "date": 1714148000841,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 9316805540,
            "unit": "ns/op\t40649208 B/op\t   67439 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 9316805540,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 40649208,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 67439,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "84043dffa2382cacff92c14e364fc37b38da1095",
          "message": "chore(deps): bump github.com/containerd/containerd from 1.7.15 to 1.7.16\n\nBumps [github.com/containerd/containerd](https://github.com/containerd/containerd) from 1.7.15 to 1.7.16.\n- [Release notes](https://github.com/containerd/containerd/releases)\n- [Changelog](https://github.com/containerd/containerd/blob/main/RELEASES.md)\n- [Commits](https://github.com/containerd/containerd/compare/v1.7.15...v1.7.16)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/containerd/containerd\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-04-26T09:15:09-07:00",
          "tree_id": "330267be500e23c13cd1839283dacb8a6c431d36",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/84043dffa2382cacff92c14e364fc37b38da1095"
        },
        "date": 1714148178707,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 7991028818,
            "unit": "ns/op\t39865816 B/op\t   67012 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 7991028818,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 39865816,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 67012,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "a3f8ba00a6905a9871a1f418566099a7e8c1264c",
          "message": "chore(deps): bump github.com/onsi/gomega from 1.32.0 to 1.33.0\n\nBumps [github.com/onsi/gomega](https://github.com/onsi/gomega) from 1.32.0 to 1.33.0.\n- [Release notes](https://github.com/onsi/gomega/releases)\n- [Changelog](https://github.com/onsi/gomega/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/onsi/gomega/compare/v1.32.0...v1.33.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/onsi/gomega\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-04-26T09:19:20-07:00",
          "tree_id": "5ee659f22a99e6e8c02a7740dc3aba3fe15c21c1",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/a3f8ba00a6905a9871a1f418566099a7e8c1264c"
        },
        "date": 1714148436457,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8113193446,
            "unit": "ns/op\t43881784 B/op\t   67519 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8113193446,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 43881784,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 67519,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "haddscot@amazon.com",
            "name": "haddscot",
            "username": "haddscot"
          },
          "committer": {
            "email": "160976906+haddscot@users.noreply.github.com",
            "name": "haddscot",
            "username": "haddscot"
          },
          "distinct": true,
          "id": "cd05d419b6e003e8ad826fc57e46dcaf325f5a95",
          "message": "fix: log errors from sendLogs with correct variable in common#Start()\n\nSigned-off-by: Scott Haddlesey <haddscot@amazon.com>",
          "timestamp": "2024-04-29T12:43:55-07:00",
          "tree_id": "21ea9abccb9ebddd0cac1fd1a512ed507b854e95",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/cd05d419b6e003e8ad826fc57e46dcaf325f5a95"
        },
        "date": 1714419911512,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8159435256,
            "unit": "ns/op\t42722488 B/op\t   67092 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8159435256,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 42722488,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 67092,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "f9900ff089358f38e15bab53b3170b05784ec731",
          "message": "chore(deps): bump golangci/golangci-lint-action from 5 to 6\n\nBumps [golangci/golangci-lint-action](https://github.com/golangci/golangci-lint-action) from 5 to 6.\n- [Release notes](https://github.com/golangci/golangci-lint-action/releases)\n- [Commits](https://github.com/golangci/golangci-lint-action/compare/v5...v6)\n\n---\nupdated-dependencies:\n- dependency-name: golangci/golangci-lint-action\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-05-09T02:09:25-07:00",
          "tree_id": "6ae2b080ef814ddb39458f54ae738236370b7033",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/f9900ff089358f38e15bab53b3170b05784ec731"
        },
        "date": 1715245837213,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8021765190,
            "unit": "ns/op\t41151256 B/op\t   67030 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8021765190,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 41151256,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 67030,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "d144a46b89a39399249826e4e4f76886aff9d824",
          "message": "chore(deps): bump github.com/onsi/gomega from 1.33.0 to 1.33.1\n\nBumps [github.com/onsi/gomega](https://github.com/onsi/gomega) from 1.33.0 to 1.33.1.\n- [Release notes](https://github.com/onsi/gomega/releases)\n- [Changelog](https://github.com/onsi/gomega/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/onsi/gomega/compare/v1.33.0...v1.33.1)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/onsi/gomega\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-05-09T02:12:42-07:00",
          "tree_id": "eaf3582f653c02ee56283407a6c07cc78c7de04b",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/d144a46b89a39399249826e4e4f76886aff9d824"
        },
        "date": 1715246037526,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8124553920,
            "unit": "ns/op\t39883104 B/op\t   67279 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8124553920,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 39883104,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 67279,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "6ac045d8456d4f01be7b4fa8da42ee46a176017e",
          "message": "chore(deps): bump github.com/onsi/ginkgo/v2 from 2.17.1 to 2.17.3\n\nBumps [github.com/onsi/ginkgo/v2](https://github.com/onsi/ginkgo) from 2.17.1 to 2.17.3.\n- [Release notes](https://github.com/onsi/ginkgo/releases)\n- [Changelog](https://github.com/onsi/ginkgo/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/onsi/ginkgo/compare/v2.17.1...v2.17.3)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/onsi/ginkgo/v2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-05-13T08:28:06-07:00",
          "tree_id": "1e001c984d5191aec6e0ad47b5bdd1e7990335a0",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/6ac045d8456d4f01be7b4fa8da42ee46a176017e"
        },
        "date": 1715614168818,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 9498182823,
            "unit": "ns/op\t39336616 B/op\t   67608 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 9498182823,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 39336616,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 67608,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walster@amazon.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "committer": {
            "email": "kern.walster@gmail.com",
            "name": "Kern Walster",
            "username": "Kern--"
          },
          "distinct": true,
          "id": "73669d70147024830b5f51c0aa5bef80fad0c31d",
          "message": "fix: update fluentd-buffer-limit documentation\n\n`fluentd-buffer-limit` is the limit of the number of events buffered, not bytes.\n\nSigned-off-by: Kern Walster <walster@amazon.com>",
          "timestamp": "2024-07-27T23:05:27Z",
          "tree_id": "3f46a05919aa5d5cca8f2f194dc69764225c2c0c",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/73669d70147024830b5f51c0aa5bef80fad0c31d"
        },
        "date": 1722121597076,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8201657343,
            "unit": "ns/op\t42959656 B/op\t   67703 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8201657343,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 42959656,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 67703,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "e451ebca9181110c0c0a1a4135174aaefe164f16",
          "message": "chore(deps): bump github.com/containerd/containerd from 1.7.16 to 1.7.20\n\nBumps [github.com/containerd/containerd](https://github.com/containerd/containerd) from 1.7.16 to 1.7.20.\n- [Release notes](https://github.com/containerd/containerd/releases)\n- [Changelog](https://github.com/containerd/containerd/blob/main/RELEASES.md)\n- [Commits](https://github.com/containerd/containerd/compare/v1.7.16...v1.7.20)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/containerd/containerd\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-08-26T08:17:42-07:00",
          "tree_id": "89325ff148e45feae45f1bd93b6cdeef1fc954fd",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/e451ebca9181110c0c0a1a4135174aaefe164f16"
        },
        "date": 1724685543029,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8442824076,
            "unit": "ns/op\t43688608 B/op\t   67813 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8442824076,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 43688608,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 67813,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "alvajus@amazon.com",
            "name": "Justin Alvarez",
            "username": "pendo324"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "3bfeb2d91e5f1ea3993e6de7e691dc232a4e63f7",
          "message": "fix linting errors\n\nSigned-off-by: Justin Alvarez <alvajus@amazon.com>",
          "timestamp": "2024-08-26T08:19:25-07:00",
          "tree_id": "ee87cc89256de12eb6a2ee5097424e2143dff32c",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/3bfeb2d91e5f1ea3993e6de7e691dc232a4e63f7"
        },
        "date": 1724685643825,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8144927142,
            "unit": "ns/op\t42611856 B/op\t   67739 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8144927142,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 42611856,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 67739,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "pendo324@users.noreply.github.com",
            "name": "Justin",
            "username": "pendo324"
          },
          "distinct": true,
          "id": "f5d8ed587d900e3df4f16b78956c1b4f7f33980c",
          "message": "chore(deps): bump github.com/docker/docker\n\nBumps [github.com/docker/docker](https://github.com/docker/docker) from 23.0.3+incompatible to 27.1.2+incompatible.\n- [Release notes](https://github.com/docker/docker/releases)\n- [Commits](https://github.com/docker/docker/compare/v23.0.3...v27.1.2)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/docker/docker\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-08-26T12:03:09-04:00",
          "tree_id": "bc3bb24e44f0105e8b539e8320fe49dbba7542a6",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/f5d8ed587d900e3df4f16b78956c1b4f7f33980c"
        },
        "date": 1724688265905,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8167831741,
            "unit": "ns/op\t41864176 B/op\t   67542 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8167831741,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 41864176,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 67542,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "pendo324@users.noreply.github.com",
            "name": "Justin",
            "username": "pendo324"
          },
          "distinct": true,
          "id": "fb7c911f5812e2a37f0ed77ed6a31ff722925c4a",
          "message": "chore(deps): bump github.com/onsi/gomega from 1.33.1 to 1.34.1\n\nBumps [github.com/onsi/gomega](https://github.com/onsi/gomega) from 1.33.1 to 1.34.1.\n- [Release notes](https://github.com/onsi/gomega/releases)\n- [Changelog](https://github.com/onsi/gomega/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/onsi/gomega/compare/v1.33.1...v1.34.1)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/onsi/gomega\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-08-27T10:40:05-04:00",
          "tree_id": "d803ae60b8a0eacab4e00aadd2f03076ce9d26f7",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/fb7c911f5812e2a37f0ed77ed6a31ff722925c4a"
        },
        "date": 1724769676586,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8698212230,
            "unit": "ns/op\t39430304 B/op\t   67666 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8698212230,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 39430304,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 67666,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "pendo324@users.noreply.github.com",
            "name": "Justin",
            "username": "pendo324"
          },
          "distinct": true,
          "id": "8b38e145f92d8443920ad2486b34ce8ec6c58b86",
          "message": "chore(deps): bump golang.org/x/sync from 0.7.0 to 0.8.0\n\nBumps [golang.org/x/sync](https://github.com/golang/sync) from 0.7.0 to 0.8.0.\n- [Commits](https://github.com/golang/sync/compare/v0.7.0...v0.8.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/sync\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-08-27T10:40:38-04:00",
          "tree_id": "a769abd4339821c16592e42252113442a0d162a5",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/8b38e145f92d8443920ad2486b34ce8ec6c58b86"
        },
        "date": 1724769709104,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8131085639,
            "unit": "ns/op\t41624056 B/op\t   67618 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8131085639,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 41624056,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 67618,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "alvajus@amazon.com",
            "name": "Justin Alvarez",
            "username": "pendo324"
          },
          "committer": {
            "email": "pendo324@users.noreply.github.com",
            "name": "Justin",
            "username": "pendo324"
          },
          "distinct": true,
          "id": "7f0490366f6cdd1588f955329d12aad55796a9ac",
          "message": "ci: migrate to EndpointResolverV2 since old methods are deprecated\n\nSigned-off-by: Justin Alvarez <alvajus@amazon.com>",
          "timestamp": "2024-08-27T11:00:42-04:00",
          "tree_id": "f34e77857dbd0bf4be982ecc8077c739c4b846db",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/7f0490366f6cdd1588f955329d12aad55796a9ac"
        },
        "date": 1724770916132,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8494332044,
            "unit": "ns/op\t43236664 B/op\t   67647 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8494332044,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 43236664,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 67647,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "pendo324@users.noreply.github.com",
            "name": "Justin",
            "username": "pendo324"
          },
          "distinct": true,
          "id": "c2c28c24d655002a3313b9f7be6c4ab92d97e1c2",
          "message": "chore(deps): bump github.com/aws/aws-sdk-go-v2/config\n\nBumps [github.com/aws/aws-sdk-go-v2/config](https://github.com/aws/aws-sdk-go-v2) from 1.27.11 to 1.27.31.\n- [Release notes](https://github.com/aws/aws-sdk-go-v2/releases)\n- [Commits](https://github.com/aws/aws-sdk-go-v2/compare/config/v1.27.11...config/v1.27.31)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/aws-sdk-go-v2/config\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-08-27T11:11:29-04:00",
          "tree_id": "81bbba272809afa125b2ac198b7437b17bd12772",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/c2c28c24d655002a3313b9f7be6c4ab92d97e1c2"
        },
        "date": 1724771565935,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8219073035,
            "unit": "ns/op\t44278928 B/op\t   67768 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8219073035,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 44278928,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 67768,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "pendo324@users.noreply.github.com",
            "name": "Justin",
            "username": "pendo324"
          },
          "distinct": true,
          "id": "e2edbb248c64324e5d197f8e3de05a639237680e",
          "message": "chore(deps): bump github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs\n\nBumps [github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs](https://github.com/aws/aws-sdk-go-v2) from 1.35.1 to 1.37.5.\n- [Release notes](https://github.com/aws/aws-sdk-go-v2/releases)\n- [Commits](https://github.com/aws/aws-sdk-go-v2/compare/service/ssm/v1.35.1...service/ssm/v1.37.5)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-08-27T11:24:17-04:00",
          "tree_id": "9333b67be74d8a94d73e01174a45a625e80134ee",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/e2edbb248c64324e5d197f8e3de05a639237680e"
        },
        "date": 1724772327452,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8243681621,
            "unit": "ns/op\t42642248 B/op\t   67642 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8243681621,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 42642248,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 67642,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "d768f37c37f1159037b54aa574c6f14e9b39ca9b",
          "message": "chore(deps): bump github.com/containerd/containerd from 1.7.20 to 1.7.24\n\nBumps [github.com/containerd/containerd](https://github.com/containerd/containerd) from 1.7.20 to 1.7.24.\n- [Release notes](https://github.com/containerd/containerd/releases)\n- [Changelog](https://github.com/containerd/containerd/blob/main/RELEASES.md)\n- [Commits](https://github.com/containerd/containerd/compare/v1.7.20...v1.7.24)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/containerd/containerd\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-11-27T21:27:24-08:00",
          "tree_id": "db479208755ebf3a515856822e5c982f578b740a",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/d768f37c37f1159037b54aa574c6f14e9b39ca9b"
        },
        "date": 1732771714482,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8385742780,
            "unit": "ns/op\t43653008 B/op\t   68440 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8385742780,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 43653008,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 68440,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "62d86ee84eb0d33b215ef59953cc12cf799f86f9",
          "message": "chore(deps): bump github.com/spf13/viper from 1.18.2 to 1.19.0\n\nBumps [github.com/spf13/viper](https://github.com/spf13/viper) from 1.18.2 to 1.19.0.\n- [Release notes](https://github.com/spf13/viper/releases)\n- [Commits](https://github.com/spf13/viper/compare/v1.18.2...v1.19.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/spf13/viper\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-11-27T21:28:12-08:00",
          "tree_id": "8ea2c20f2368ca8feed5f86cd13cd1aa5866d3ae",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/62d86ee84eb0d33b215ef59953cc12cf799f86f9"
        },
        "date": 1732771761548,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8291158815,
            "unit": "ns/op\t42989888 B/op\t   68708 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8291158815,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 42989888,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 68708,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "267af9a866c28d0c9193398d039f93bae5a1f35e",
          "message": "chore(deps): bump github.com/docker/docker\n\nBumps [github.com/docker/docker](https://github.com/docker/docker) from 27.1.2+incompatible to 27.3.1+incompatible.\n- [Release notes](https://github.com/docker/docker/releases)\n- [Commits](https://github.com/docker/docker/compare/v27.1.2...v27.3.1)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/docker/docker\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-11-27T21:31:01-08:00",
          "tree_id": "5fd841231e33911a329647c94f5eb56e0aa4dcae",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/267af9a866c28d0c9193398d039f93bae5a1f35e"
        },
        "date": 1732771932076,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8362695303,
            "unit": "ns/op\t43340576 B/op\t   68811 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8362695303,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 43340576,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 68811,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "7200179042559ccc71dc31f61b50dcb7237fca82",
          "message": "chore(deps): bump github.com/stretchr/testify from 1.9.0 to 1.10.0\n\nBumps [github.com/stretchr/testify](https://github.com/stretchr/testify) from 1.9.0 to 1.10.0.\n- [Release notes](https://github.com/stretchr/testify/releases)\n- [Commits](https://github.com/stretchr/testify/compare/v1.9.0...v1.10.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/stretchr/testify\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-11-30T09:34:49-08:00",
          "tree_id": "3b0ff666817d75af438605959c538e92ec270783",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/7200179042559ccc71dc31f61b50dcb7237fca82"
        },
        "date": 1732988159270,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 9041754922,
            "unit": "ns/op\t42415296 B/op\t   69351 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 9041754922,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 42415296,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 69351,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "1dd30fdb715538a4ee90ef0669e56ffc166278fc",
          "message": "chore(deps): bump github.com/aws/aws-sdk-go-v2 from 1.30.4 to 1.32.5\n\nBumps [github.com/aws/aws-sdk-go-v2](https://github.com/aws/aws-sdk-go-v2) from 1.30.4 to 1.32.5.\n- [Release notes](https://github.com/aws/aws-sdk-go-v2/releases)\n- [Commits](https://github.com/aws/aws-sdk-go-v2/compare/v1.30.4...v1.32.5)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/aws-sdk-go-v2\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-11-30T09:35:33-08:00",
          "tree_id": "2185a8891dc8a6bc88166728778ed8b6d619b89a",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/1dd30fdb715538a4ee90ef0669e56ffc166278fc"
        },
        "date": 1732988209534,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 9514040822,
            "unit": "ns/op\t41079168 B/op\t   69596 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 9514040822,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 41079168,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 69596,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "53e831cf0054e57f8416f061c357ccb86c474f1f",
          "message": "chore(deps): bump golang.org/x/sync from 0.8.0 to 0.9.0\n\nBumps [golang.org/x/sync](https://github.com/golang/sync) from 0.8.0 to 0.9.0.\n- [Commits](https://github.com/golang/sync/compare/v0.8.0...v0.9.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/sync\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-11-30T09:45:57-08:00",
          "tree_id": "34dd65001bd6810e401a0567a8bc88a7e723c541",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/53e831cf0054e57f8416f061c357ccb86c474f1f"
        },
        "date": 1732988826040,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8304537612,
            "unit": "ns/op\t44414216 B/op\t   68873 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8304537612,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 44414216,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 68873,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "14db8bfcd3ecb6bdbf65643f37b1a548d82cd33c",
          "message": "chore(deps): bump github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs\n\nBumps [github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs](https://github.com/aws/aws-sdk-go-v2) from 1.37.5 to 1.44.0.\n- [Release notes](https://github.com/aws/aws-sdk-go-v2/releases)\n- [Commits](https://github.com/aws/aws-sdk-go-v2/compare/service/kms/v1.37.5...service/s3/v1.44.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-12-01T22:40:03-08:00",
          "tree_id": "eefb1457a5a0b2d15a68b804c66a47da8b47b1b3",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/14db8bfcd3ecb6bdbf65643f37b1a548d82cd33c"
        },
        "date": 1733121677615,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8849969598,
            "unit": "ns/op\t39946848 B/op\t   69653 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8849969598,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 39946848,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 69653,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "86ca7a52048b76e3ec6d167dc01d199e0e8cca7d",
          "message": "chore(deps): bump github.com/aws/aws-sdk-go-v2/config\n\nBumps [github.com/aws/aws-sdk-go-v2/config](https://github.com/aws/aws-sdk-go-v2) from 1.27.31 to 1.28.6.\n- [Release notes](https://github.com/aws/aws-sdk-go-v2/releases)\n- [Commits](https://github.com/aws/aws-sdk-go-v2/compare/config/v1.27.31...config/v1.28.6)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/aws-sdk-go-v2/config\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-12-01T22:45:51-08:00",
          "tree_id": "67dc8af6b234d745f3b7ad0f97a22edbb946e9a2",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/86ca7a52048b76e3ec6d167dc01d199e0e8cca7d"
        },
        "date": 1733122019390,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8326250258,
            "unit": "ns/op\t42331752 B/op\t   69922 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8326250258,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 42331752,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 69922,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "b2df51922171dff77611e6e4959a0d858e0a61fa",
          "message": "chore(deps): bump golang.org/x/sync from 0.9.0 to 0.10.0\n\nBumps [golang.org/x/sync](https://github.com/golang/sync) from 0.9.0 to 0.10.0.\n- [Commits](https://github.com/golang/sync/compare/v0.9.0...v0.10.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/sync\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-12-05T23:43:55-08:00",
          "tree_id": "d63ce7d09d05469dc2053b80ed03059025ef747e",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/b2df51922171dff77611e6e4959a0d858e0a61fa"
        },
        "date": 1733471108362,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8390017784,
            "unit": "ns/op\t44989288 B/op\t   68827 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8390017784,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 44989288,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 68827,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "57137a86b465bb1f6a6c085322fd819309b66cfc",
          "message": "chore(deps): bump github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs\n\nBumps [github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs](https://github.com/aws/aws-sdk-go-v2) from 1.44.0 to 1.45.0.\n- [Release notes](https://github.com/aws/aws-sdk-go-v2/releases)\n- [Commits](https://github.com/aws/aws-sdk-go-v2/compare/service/s3/v1.44.0...service/s3/v1.45.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-12-05T23:44:57-08:00",
          "tree_id": "98cba0e2785a36946f808c8fae0f893dd2936e25",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/57137a86b465bb1f6a6c085322fd819309b66cfc"
        },
        "date": 1733471166149,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8285176898,
            "unit": "ns/op\t42709216 B/op\t   68747 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8285176898,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 42709216,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 68747,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "aa09eb43227a0a4097c1b7047be2a641d53e8566",
          "message": "chore(deps): bump github.com/aws/aws-sdk-go-v2 from 1.32.6 to 1.32.7\n\nBumps [github.com/aws/aws-sdk-go-v2](https://github.com/aws/aws-sdk-go-v2) from 1.32.6 to 1.32.7.\n- [Release notes](https://github.com/aws/aws-sdk-go-v2/releases)\n- [Commits](https://github.com/aws/aws-sdk-go-v2/compare/v1.32.6...v1.32.7)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/aws-sdk-go-v2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-12-19T21:43:03-06:00",
          "tree_id": "ec15c844189012f09db32f1824f6843df275a3a4",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/aa09eb43227a0a4097c1b7047be2a641d53e8566"
        },
        "date": 1734666254306,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8321795486,
            "unit": "ns/op\t41302688 B/op\t   68813 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8321795486,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 41302688,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 68813,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "fbafc0f802547f18608524c25ac4723cb8dabe82",
          "message": "chore(deps): bump github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs\n\nBumps [github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs](https://github.com/aws/aws-sdk-go-v2) from 1.45.0 to 1.45.1.\n- [Release notes](https://github.com/aws/aws-sdk-go-v2/releases)\n- [Commits](https://github.com/aws/aws-sdk-go-v2/compare/service/s3/v1.45.0...service/s3/v1.45.1)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-12-19T21:50:36-06:00",
          "tree_id": "74f2cfb2a88510b3d41ba1e595512363861f1046",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/fbafc0f802547f18608524c25ac4723cb8dabe82"
        },
        "date": 1734666706748,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8502014111,
            "unit": "ns/op\t42465624 B/op\t   68797 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8502014111,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 42465624,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 68797,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "6c0290ce602d851f12082c0511412d393143b257",
          "message": "chore(deps): bump github.com/aws/aws-sdk-go-v2/config\n\nBumps [github.com/aws/aws-sdk-go-v2/config](https://github.com/aws/aws-sdk-go-v2) from 1.28.6 to 1.28.7.\n- [Release notes](https://github.com/aws/aws-sdk-go-v2/releases)\n- [Commits](https://github.com/aws/aws-sdk-go-v2/compare/config/v1.28.6...config/v1.28.7)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/aws-sdk-go-v2/config\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2024-12-27T11:29:15-06:00",
          "tree_id": "f9d68125ee0fb20426a8066bfe288e5ea282efe0",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/6c0290ce602d851f12082c0511412d393143b257"
        },
        "date": 1735320634780,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8230995409,
            "unit": "ns/op\t42229376 B/op\t   68664 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8230995409,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 42229376,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 68664,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "411577237d621cda8df30e89401e903cb8acff8c",
          "message": "chore(deps): bump github.com/aws/aws-sdk-go-v2/config\n\nBumps [github.com/aws/aws-sdk-go-v2/config](https://github.com/aws/aws-sdk-go-v2) from 1.28.7 to 1.28.9.\n- [Release notes](https://github.com/aws/aws-sdk-go-v2/releases)\n- [Changelog](https://github.com/aws/aws-sdk-go-v2/blob/main/changelog-template.json)\n- [Commits](https://github.com/aws/aws-sdk-go-v2/compare/config/v1.28.7...config/v1.28.9)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/aws-sdk-go-v2/config\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-01-10T00:18:37-06:00",
          "tree_id": "d855b11868cc22421f2a32088d0909ccaa4ee27a",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/411577237d621cda8df30e89401e903cb8acff8c"
        },
        "date": 1736490001540,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8616327529,
            "unit": "ns/op\t41382000 B/op\t   70382 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8616327529,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 41382000,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 70382,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "79173d16d80abf212f446464446357328cc53be3",
          "message": "chore(deps): bump golang.org/x/net from 0.27.0 to 0.33.0\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2025-01-17T13:08:12-08:00",
          "tree_id": "08b3de2794ec7f0fe69741d43efacc2efab18434",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/79173d16d80abf212f446464446357328cc53be3"
        },
        "date": 1737148170846,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8783773164,
            "unit": "ns/op\t42792208 B/op\t   71009 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8783773164,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 42792208,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 71009,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "niyatim@amazon.com",
            "name": "niyatim",
            "username": "niyatim23"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "49325187b4190c5da974f2c1f84d0bc89c99b340",
          "message": "update go-versions",
          "timestamp": "2025-03-12T18:07:51-05:00",
          "tree_id": "b811a3fe4c5b4eeea849d08fbe520f30b28e7ad2",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/49325187b4190c5da974f2c1f84d0bc89c99b340"
        },
        "date": 1741820945697,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8373500336,
            "unit": "ns/op\t41705056 B/op\t   68797 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8373500336,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 41705056,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 68797,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "2b0c9cb68be6f1053ec5c5bab1e6b37dc4f4deda",
          "message": "chore(deps): bump github.com/onsi/ginkgo/v2 from 2.19.0 to 2.23.0\n\nBumps [github.com/onsi/ginkgo/v2](https://github.com/onsi/ginkgo) from 2.19.0 to 2.23.0.\n- [Release notes](https://github.com/onsi/ginkgo/releases)\n- [Changelog](https://github.com/onsi/ginkgo/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/onsi/ginkgo/compare/v2.19.0...v2.23.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/onsi/ginkgo/v2\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-03-12T18:37:51-05:00",
          "tree_id": "8a838b2a68409341cd2110bd1495d90a71366fc7",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/2b0c9cb68be6f1053ec5c5bab1e6b37dc4f4deda"
        },
        "date": 1741822754919,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8324907349,
            "unit": "ns/op\t41103864 B/op\t   69636 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8324907349,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 41103864,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 69636,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "aae7792c6b207cf8c82f54f73468b857d043234b",
          "message": "chore(deps): bump github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs\n\nBumps [github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs](https://github.com/aws/aws-sdk-go-v2) from 1.45.1 to 1.46.1.\n- [Release notes](https://github.com/aws/aws-sdk-go-v2/releases)\n- [Changelog](https://github.com/aws/aws-sdk-go-v2/blob/main/changelog-template.json)\n- [Commits](https://github.com/aws/aws-sdk-go-v2/compare/service/s3/v1.45.1...service/ssm/v1.46.1)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-03-12T18:38:15-05:00",
          "tree_id": "75f6f9b344e10a995e955b2bee3f6aa4430fee56",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/aae7792c6b207cf8c82f54f73468b857d043234b"
        },
        "date": 1741822776765,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8441470572,
            "unit": "ns/op\t43737552 B/op\t   69607 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8441470572,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 43737552,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 69607,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "7806ae883481c03ab3890a88eb331ca10a2b069a",
          "message": "chore(deps): bump golang.org/x/sync from 0.11.0 to 0.12.0\n\nBumps [golang.org/x/sync](https://github.com/golang/sync) from 0.11.0 to 0.12.0.\n- [Commits](https://github.com/golang/sync/compare/v0.11.0...v0.12.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/sync\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-03-12T23:15:17-05:00",
          "tree_id": "7eaf64cf47d1e6dd5bd35314ae1aa1afb3a918ca",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/7806ae883481c03ab3890a88eb331ca10a2b069a"
        },
        "date": 1741839390047,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8405983783,
            "unit": "ns/op\t41570488 B/op\t   69537 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8405983783,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 41570488,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 69537,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "b0454bd8df5fa5f8bfa348b7a14d9e6577e2db43",
          "message": "chore(deps): bump github.com/aws/aws-sdk-go-v2/config\n\nBumps [github.com/aws/aws-sdk-go-v2/config](https://github.com/aws/aws-sdk-go-v2) from 1.28.9 to 1.29.9.\n- [Release notes](https://github.com/aws/aws-sdk-go-v2/releases)\n- [Changelog](https://github.com/aws/aws-sdk-go-v2/blob/main/changelog-template.json)\n- [Commits](https://github.com/aws/aws-sdk-go-v2/compare/config/v1.28.9...config/v1.29.9)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/aws-sdk-go-v2/config\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-03-12T23:15:41-05:00",
          "tree_id": "71806f2885a01d9fd12555582576baa949cf3cba",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/b0454bd8df5fa5f8bfa348b7a14d9e6577e2db43"
        },
        "date": 1741839418272,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8611427303,
            "unit": "ns/op\t41989664 B/op\t   69751 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8611427303,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 41989664,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 69751,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "23f2f92a5bdd776dddc3d1d24dc85beeb60db8c0",
          "message": "chore(deps): bump github.com/containerd/containerd from 1.7.24 to 1.7.26\n\nBumps [github.com/containerd/containerd](https://github.com/containerd/containerd) from 1.7.24 to 1.7.26.\n- [Release notes](https://github.com/containerd/containerd/releases)\n- [Changelog](https://github.com/containerd/containerd/blob/main/RELEASES.md)\n- [Commits](https://github.com/containerd/containerd/compare/v1.7.24...v1.7.26)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/containerd/containerd\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-03-12T23:16:09-05:00",
          "tree_id": "2c26269ba44736709883f9e9ecf312524ffcf2b8",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/23f2f92a5bdd776dddc3d1d24dc85beeb60db8c0"
        },
        "date": 1741839445461,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8239034909,
            "unit": "ns/op\t45088112 B/op\t   69845 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8239034909,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 45088112,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 69845,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "macedonv@amazon.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "346a924db328f540389a6e51d3d303c2318fe8a5",
          "message": "ci: add git secrets scanning\n\nThis change adds a GitHub Actions job to validate git secrets are not\nsubmitted to version control.\n\nSigned-off-by: Austin Vazquez <macedonv@amazon.com>",
          "timestamp": "2025-03-12T23:16:22-05:00",
          "tree_id": "9d53f2505127f9c3dd10a9007e620429cb446461",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/346a924db328f540389a6e51d3d303c2318fe8a5"
        },
        "date": 1741839466776,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 9882232300,
            "unit": "ns/op\t39819000 B/op\t   70248 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 9882232300,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 39819000,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 70248,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "32de70d0dbfb6388a10762f0885f66bb2502f664",
          "message": "chore(deps): bump github.com/aws/smithy-go from 1.22.2 to 1.22.3\n\nBumps [github.com/aws/smithy-go](https://github.com/aws/smithy-go) from 1.22.2 to 1.22.3.\n- [Release notes](https://github.com/aws/smithy-go/releases)\n- [Changelog](https://github.com/aws/smithy-go/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/aws/smithy-go/compare/v1.22.2...v1.22.3)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/smithy-go\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-03-14T15:01:05-05:00",
          "tree_id": "0a29531a1b08d00a0bff21920474d6b2306fcfa4",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/32de70d0dbfb6388a10762f0885f66bb2502f664"
        },
        "date": 1741982544039,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8471400629,
            "unit": "ns/op\t42002368 B/op\t   69587 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8471400629,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 42002368,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 69587,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "2c46160bef15f7cbc09a91534e37d510773e8995",
          "message": "chore(deps): bump github.com/spf13/pflag from 1.0.5 to 1.0.6\n\nBumps [github.com/spf13/pflag](https://github.com/spf13/pflag) from 1.0.5 to 1.0.6.\n- [Release notes](https://github.com/spf13/pflag/releases)\n- [Commits](https://github.com/spf13/pflag/compare/v1.0.5...v1.0.6)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/spf13/pflag\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-03-14T15:03:53-05:00",
          "tree_id": "19d0529d870e4862a498ec5fef1aaab5ffce2587",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/2c46160bef15f7cbc09a91534e37d510773e8995"
        },
        "date": 1741982711629,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8359262247,
            "unit": "ns/op\t40333488 B/op\t   69648 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8359262247,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 40333488,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 69648,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "1532819356ebb035fa0be18c27d8a4fd9e72ace6",
          "message": "chore(deps): bump github.com/containerd/containerd from 1.7.26 to 1.7.27\n\nBumps [github.com/containerd/containerd](https://github.com/containerd/containerd) from 1.7.26 to 1.7.27.\n- [Release notes](https://github.com/containerd/containerd/releases)\n- [Changelog](https://github.com/containerd/containerd/blob/main/RELEASES.md)\n- [Commits](https://github.com/containerd/containerd/compare/v1.7.26...v1.7.27)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/containerd/containerd\n  dependency-type: direct:production\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-03-17T22:49:05-05:00",
          "tree_id": "935fa001c0cb2937a750de40b325380cdc778020",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/1532819356ebb035fa0be18c27d8a4fd9e72ace6"
        },
        "date": 1742269824099,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8656747288,
            "unit": "ns/op\t40247296 B/op\t   70811 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8656747288,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 40247296,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 70811,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "b007240f9e40d5acc8b38c265cdc41c06b9c861c",
          "message": "chore(deps): bump github.com/spf13/viper from 1.19.0 to 1.20.0\n\nBumps [github.com/spf13/viper](https://github.com/spf13/viper) from 1.19.0 to 1.20.0.\n- [Release notes](https://github.com/spf13/viper/releases)\n- [Commits](https://github.com/spf13/viper/compare/v1.19.0...v1.20.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/spf13/viper\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-03-18T08:53:05-05:00",
          "tree_id": "37bd26eda89013b5a132749390a0e17fa60bf6aa",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/b007240f9e40d5acc8b38c265cdc41c06b9c861c"
        },
        "date": 1742306086476,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 10050442377,
            "unit": "ns/op\t17516616 B/op\t   70679 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 10050442377,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 17516616,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 70679,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "71aaf3388ba8801427d8c6a77ca6534f305e5268",
          "message": "chore(deps): bump github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs\n\nBumps [github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs](https://github.com/aws/aws-sdk-go-v2) from 1.46.1 to 1.47.0.\n- [Release notes](https://github.com/aws/aws-sdk-go-v2/releases)\n- [Changelog](https://github.com/aws/aws-sdk-go-v2/blob/main/changelog-template.json)\n- [Commits](https://github.com/aws/aws-sdk-go-v2/compare/service/ssm/v1.46.1...service/s3/v1.47.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-03-18T08:54:03-05:00",
          "tree_id": "156315178745674a0a94a02cf1be744b8de8b391",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/71aaf3388ba8801427d8c6a77ca6534f305e5268"
        },
        "date": 1742306122221,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8488467398,
            "unit": "ns/op\t25313040 B/op\t   70254 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8488467398,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 25313040,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 70254,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "c9288da6ea2ab82e986de6ade6f8aeab1671eb3e",
          "message": "chore(deps): bump github.com/onsi/ginkgo/v2 from 2.23.0 to 2.23.2\n\nBumps [github.com/onsi/ginkgo/v2](https://github.com/onsi/ginkgo) from 2.23.0 to 2.23.2.\n- [Release notes](https://github.com/onsi/ginkgo/releases)\n- [Changelog](https://github.com/onsi/ginkgo/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/onsi/ginkgo/compare/v2.23.0...v2.23.2)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/onsi/ginkgo/v2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-03-21T09:54:11-05:00",
          "tree_id": "9e02935a9c244838b1b73709865091a5ea3eb796",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/c9288da6ea2ab82e986de6ade6f8aeab1671eb3e"
        },
        "date": 1742568932156,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8428019656,
            "unit": "ns/op\t21046880 B/op\t   70176 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8428019656,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 21046880,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 70176,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "92ceae6bd2125672f2ef2c10acf5e56d89526715",
          "message": "chore(deps): bump github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs\n\nBumps [github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs](https://github.com/aws/aws-sdk-go-v2) from 1.47.0 to 1.47.1.\n- [Release notes](https://github.com/aws/aws-sdk-go-v2/releases)\n- [Changelog](https://github.com/aws/aws-sdk-go-v2/blob/main/changelog-template.json)\n- [Commits](https://github.com/aws/aws-sdk-go-v2/compare/service/s3/v1.47.0...service/s3/v1.47.1)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-03-21T09:55:00-05:00",
          "tree_id": "02df248e2af8810a2623e20f1f88a15af5b949a6",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/92ceae6bd2125672f2ef2c10acf5e56d89526715"
        },
        "date": 1742568977906,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8461542717,
            "unit": "ns/op\t27945784 B/op\t   70183 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8461542717,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 27945784,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 70183,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "treyrichbourg@gmail.com",
            "name": "treyrichbourg",
            "username": "treyrichbourg"
          },
          "committer": {
            "email": "47723536+Shubhranshu153@users.noreply.github.com",
            "name": "Subhransu",
            "username": "Shubhranshu153"
          },
          "distinct": true,
          "id": "ca44c30fb31f1e07fe1c98730b31f658800c2426",
          "message": "feat: add support for awslogs-format",
          "timestamp": "2025-04-10T09:09:13-07:00",
          "tree_id": "f9a7936716cecaf2fdb7cbd2a3c093611b687999",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/ca44c30fb31f1e07fe1c98730b31f658800c2426"
        },
        "date": 1744301431165,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8646316542,
            "unit": "ns/op\t19090768 B/op\t   70443 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8646316542,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 19090768,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 70443,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "xingzhen@amazon.com",
            "name": "Xing Zheng",
            "username": "xxx0624"
          },
          "committer": {
            "email": "xingzheng.cs@gmail.com",
            "name": "xingzhen",
            "username": "xxx0624"
          },
          "distinct": true,
          "id": "9d950b0146af7637800c2643d06865a2ca750d52",
          "message": "Ignore the error from the log driver",
          "timestamp": "2025-04-10T16:09:04-07:00",
          "tree_id": "177525052ea3909109d3c16ab23e2bef1683daf3",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/9d950b0146af7637800c2643d06865a2ca750d52"
        },
        "date": 1744326620243,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8478914702,
            "unit": "ns/op\t19709800 B/op\t   69988 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8478914702,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 19709800,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 69988,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "f2588df74ee84b2d72d3e9e1ada3e0d7c7dfc486",
          "message": "chore(deps): bump github.com/aws/aws-sdk-go-v2/config\n\nBumps [github.com/aws/aws-sdk-go-v2/config](https://github.com/aws/aws-sdk-go-v2) from 1.29.9 to 1.29.14.\n- [Release notes](https://github.com/aws/aws-sdk-go-v2/releases)\n- [Changelog](https://github.com/aws/aws-sdk-go-v2/blob/main/changelog-template.json)\n- [Commits](https://github.com/aws/aws-sdk-go-v2/compare/config/v1.29.9...config/v1.29.14)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/aws-sdk-go-v2/config\n  dependency-version: 1.29.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-05-05T16:34:58-07:00",
          "tree_id": "c0ed088ca0185da5f5f60f531a83edbe7144bffc",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/f2588df74ee84b2d72d3e9e1ada3e0d7c7dfc486"
        },
        "date": 1746488173805,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8265750883,
            "unit": "ns/op\t30250080 B/op\t   70033 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8265750883,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 30250080,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 70033,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "7c6708380edacd48ad01242a3fc8d8608b710c33",
          "message": "chore(deps): bump github.com/onsi/ginkgo/v2 from 2.23.2 to 2.23.4\n\nBumps [github.com/onsi/ginkgo/v2](https://github.com/onsi/ginkgo) from 2.23.2 to 2.23.4.\n- [Release notes](https://github.com/onsi/ginkgo/releases)\n- [Changelog](https://github.com/onsi/ginkgo/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/onsi/ginkgo/compare/v2.23.2...v2.23.4)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/onsi/ginkgo/v2\n  dependency-version: 2.23.4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-05-05T16:40:39-07:00",
          "tree_id": "134eee3b76c5966fd02f20605cde05a9ad9adf34",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/7c6708380edacd48ad01242a3fc8d8608b710c33"
        },
        "date": 1746488515310,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8309471321,
            "unit": "ns/op\t25894096 B/op\t   70304 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8309471321,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 25894096,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 70304,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "04f3f7aea424d8c51b012f6c7ca54efbd49ea347",
          "message": "chore(deps): bump github.com/onsi/gomega from 1.36.2 to 1.37.0\n\nBumps [github.com/onsi/gomega](https://github.com/onsi/gomega) from 1.36.2 to 1.37.0.\n- [Release notes](https://github.com/onsi/gomega/releases)\n- [Changelog](https://github.com/onsi/gomega/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/onsi/gomega/compare/v1.36.2...v1.37.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/onsi/gomega\n  dependency-version: 1.37.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-05-05T16:46:46-07:00",
          "tree_id": "6eb1be12490f234a4371e9b3d2e0865c3838bf8d",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/04f3f7aea424d8c51b012f6c7ca54efbd49ea347"
        },
        "date": 1746488884622,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8553598681,
            "unit": "ns/op\t21485016 B/op\t   70095 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8553598681,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 21485016,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 70095,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "e773e50fcfccc2690d319508120158e88885a9d5",
          "message": "chore(deps): bump golang.org/x/net from 0.36.0 to 0.38.0\n\nBumps [golang.org/x/net](https://github.com/golang/net) from 0.36.0 to 0.38.0.\n- [Commits](https://github.com/golang/net/compare/v0.36.0...v0.38.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/net\n  dependency-version: 0.38.0\n  dependency-type: indirect\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-05-05T16:53:08-07:00",
          "tree_id": "414ac01a88c87f1875222ffd29bcbc197584a64f",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/e773e50fcfccc2690d319508120158e88885a9d5"
        },
        "date": 1746489257762,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8311503804,
            "unit": "ns/op\t24904824 B/op\t   70066 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8311503804,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 24904824,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 70066,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "a6f8c3a12bc8850400e76ede3f63e1c0383fb63b",
          "message": "chore(deps): bump github.com/spf13/viper from 1.20.0 to 1.20.1\n\nBumps [github.com/spf13/viper](https://github.com/spf13/viper) from 1.20.0 to 1.20.1.\n- [Release notes](https://github.com/spf13/viper/releases)\n- [Commits](https://github.com/spf13/viper/compare/v1.20.0...v1.20.1)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/spf13/viper\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-05-05T17:00:08-07:00",
          "tree_id": "710035f1c125aeab0722b22d3500e85f40812417",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/a6f8c3a12bc8850400e76ede3f63e1c0383fb63b"
        },
        "date": 1746489692200,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8879632981,
            "unit": "ns/op\t17543536 B/op\t   69883 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8879632981,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 17543536,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 69883,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "1326c0ea24dc7e8e9942e12d4f83fd8c2fc26705",
          "message": "chore(deps): bump golang.org/x/sync from 0.12.0 to 0.14.0\n\nBumps [golang.org/x/sync](https://github.com/golang/sync) from 0.12.0 to 0.14.0.\n- [Commits](https://github.com/golang/sync/compare/v0.12.0...v0.14.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/sync\n  dependency-version: 0.14.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-05-05T19:23:38-07:00",
          "tree_id": "2424aea21b3dd1bd84d75a8176b2181361472156",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/1326c0ea24dc7e8e9942e12d4f83fd8c2fc26705"
        },
        "date": 1746498290126,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8409954400,
            "unit": "ns/op\t20687520 B/op\t   69888 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8409954400,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 20687520,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 69888,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "8b28f7b7abc114a774cb4e9e6e069dea3c1584c7",
          "message": "chore(deps): bump github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs\n\nBumps [github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs](https://github.com/aws/aws-sdk-go-v2) from 1.47.1 to 1.48.0.\n- [Release notes](https://github.com/aws/aws-sdk-go-v2/releases)\n- [Changelog](https://github.com/aws/aws-sdk-go-v2/blob/main/changelog-template.json)\n- [Commits](https://github.com/aws/aws-sdk-go-v2/compare/service/s3/v1.47.1...service/s3/v1.48.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs\n  dependency-version: 1.48.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-05-05T19:24:28-07:00",
          "tree_id": "c406ee9bc97a90a5c4ad7b438d1105006b51014b",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/8b28f7b7abc114a774cb4e9e6e069dea3c1584c7"
        },
        "date": 1746498337643,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8267844790,
            "unit": "ns/op\t20649808 B/op\t   70207 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8267844790,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 20649808,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 70207,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "2b3c350842e973a387b096d3aa2b7c32760d3869",
          "message": "chore(deps): bump github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs\n\nBumps [github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs](https://github.com/aws/aws-sdk-go-v2) from 1.48.0 to 1.49.0.\n- [Release notes](https://github.com/aws/aws-sdk-go-v2/releases)\n- [Changelog](https://github.com/aws/aws-sdk-go-v2/blob/main/changelog-template.json)\n- [Commits](https://github.com/aws/aws-sdk-go-v2/compare/service/s3/v1.48.0...service/s3/v1.49.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs\n  dependency-version: 1.49.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-05-11T19:49:27-07:00",
          "tree_id": "7c61cf1dd61e72b7991f3655064d64216274c385",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/2b3c350842e973a387b096d3aa2b7c32760d3869"
        },
        "date": 1747018239295,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8432773121,
            "unit": "ns/op\t21546360 B/op\t   70294 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8432773121,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 21546360,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 70294,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "55906459+austinvazquez@users.noreply.github.com",
            "name": "Austin Vazquez",
            "username": "austinvazquez"
          },
          "distinct": true,
          "id": "5b3285037d0e9c1e1fbbb711f354a401869c6bf5",
          "message": "chore(deps): bump github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs\n\nBumps [github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs](https://github.com/aws/aws-sdk-go-v2) from 1.49.0 to 1.50.0.\n- [Release notes](https://github.com/aws/aws-sdk-go-v2/releases)\n- [Changelog](https://github.com/aws/aws-sdk-go-v2/blob/main/changelog-template.json)\n- [Commits](https://github.com/aws/aws-sdk-go-v2/compare/service/s3/v1.49.0...service/s3/v1.50.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs\n  dependency-version: 1.50.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-05-14T19:09:34-07:00",
          "tree_id": "11ce69bf62494fa90370b22d522dd02032d81e16",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/5b3285037d0e9c1e1fbbb711f354a401869c6bf5"
        },
        "date": 1747275049820,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8628715147,
            "unit": "ns/op\t20884424 B/op\t   70046 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8628715147,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 20884424,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 70046,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "aithal@amazon.com",
            "name": "Anirudh Aithal",
            "username": "aaithal"
          },
          "committer": {
            "email": "aithal@amazon.com",
            "name": "Anirudh Aithal",
            "username": "aaithal"
          },
          "distinct": true,
          "id": "6ba0f849bba786cedcb150881fdebfefed7cfb74",
          "message": "fluentd: set default timeout for writes\n\nSet a default value for fluentd write timeout. This helps the client\nexit the write operation with an error if the server is unresponsive.\n\nSigned-off-by: Anirudh Aithal <aithal@amazon.com>",
          "timestamp": "2025-06-23T15:56:14-07:00",
          "tree_id": "2bccb3374358a8580c9de9d1e010b3bbc0d3d9b0",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/6ba0f849bba786cedcb150881fdebfefed7cfb74"
        },
        "date": 1750719451069,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8299012939,
            "unit": "ns/op\t27002736 B/op\t   69933 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8299012939,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 27002736,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 69933,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "aithal@amazon.com",
            "name": "Anirudh Aithal",
            "username": "aaithal"
          },
          "committer": {
            "email": "aithal@amazon.com",
            "name": "Anirudh Aithal",
            "username": "aaithal"
          },
          "distinct": true,
          "id": "38423f49349d4d818f1a7a326f59f19d4fa842a9",
          "message": "awslogs: explicitly handle CreateStreamKey validaton error\n\nThere's a bug upstream, where a validation error is returned for\n\"awslogs-create-stream\". Explcitly handle that and ignore it for the\ntime being,\n\nReferences:\n- https://github.com/moby/moby/blob/83264918d3e1c61341511e360a7277150b914b3f/daemon/logger/awslogs/cloudwatchlogs.go#L739\n- https://github.com/moby/moby/issues/50346\n\nSigned-off-by: Anirudh Aithal <aithal@amazon.com>",
          "timestamp": "2025-07-08T15:32:24-07:00",
          "tree_id": "532b2a4a5b68b7d3279d223cc86009bb96c0eadf",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/38423f49349d4d818f1a7a326f59f19d4fa842a9"
        },
        "date": 1752014027148,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8592999839,
            "unit": "ns/op\t28623592 B/op\t   68769 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8592999839,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 28623592,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 68769,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "aithal@amazon.com",
            "name": "Anirudh Aithal",
            "username": "aaithal"
          },
          "committer": {
            "email": "aithal@amazon.com",
            "name": "Anirudh Aithal",
            "username": "aaithal"
          },
          "distinct": true,
          "id": "6834e59ae781cc6bb642b9777ab93721355e85df",
          "message": "fix: handle flag parsing errors and add missing fluentd write timeout flag\n\nReplace pflag.Parse() with pflag.CommandLine.Parse() to catch and handle\nflag parsing errors instead of panicking. Add missing pflag definition\nfor fluentd-write-timeout in init.go. This improves debugging by\nensuring error messages are logged before exit.\n\nSigned-off-by: Anirudh Aithal <aithal@amazon.com>",
          "timestamp": "2025-07-10T14:51:30-07:00",
          "tree_id": "2c831d38e4b675c0693c77ab5ed055fe9b5904e2",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/6834e59ae781cc6bb642b9777ab93721355e85df"
        },
        "date": 1752184375134,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8371213616,
            "unit": "ns/op\t19775872 B/op\t   68605 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8371213616,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 19775872,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 68605,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "willmyrs@amazon.com",
            "name": "William Myers",
            "username": "willmyrs"
          },
          "committer": {
            "email": "willmyrs@amazon.com",
            "name": "William Myers",
            "username": "willmyrs"
          },
          "distinct": true,
          "id": "1a2e87dd1a7b20c3b3d8f2061db3e23960eb6998",
          "message": "fix: accept splunk terms",
          "timestamp": "2025-11-18T19:46:10-08:00",
          "tree_id": "b6a1c90bea5e9d801049c7eb4f9a0cf5e5dc2b1b",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/1a2e87dd1a7b20c3b3d8f2061db3e23960eb6998"
        },
        "date": 1763524052429,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8374879662,
            "unit": "ns/op\t27072616 B/op\t   68896 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8374879662,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 27072616,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 68896,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "villalta.jose@gmail.com",
            "name": "Jose A. Villalta Jr.",
            "username": "JoseVillalta"
          },
          "distinct": true,
          "id": "1a8eb8cf6d480bedd982105b668721bb2b839699",
          "message": "chore(deps): bump github.com/containerd/containerd from 1.7.27 to 1.7.29\n\nBumps [github.com/containerd/containerd](https://github.com/containerd/containerd) from 1.7.27 to 1.7.29.\n- [Release notes](https://github.com/containerd/containerd/releases)\n- [Changelog](https://github.com/containerd/containerd/blob/main/RELEASES.md)\n- [Commits](https://github.com/containerd/containerd/compare/v1.7.27...v1.7.29)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/containerd/containerd\n  dependency-version: 1.7.29\n  dependency-type: direct:production\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2025-11-19T06:36:06-08:00",
          "tree_id": "b7e7c952a0eba715f7d6b2ea617b667da0815dfe",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/1a8eb8cf6d480bedd982105b668721bb2b839699"
        },
        "date": 1763563058697,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8828987637,
            "unit": "ns/op\t23371264 B/op\t   68982 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8828987637,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 23371264,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 68982,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "willmyrs@amazon.com",
            "name": "William Myers",
            "username": "willmyrs"
          },
          "committer": {
            "email": "willmyrs@amazon.com",
            "name": "William Myers",
            "username": "willmyrs"
          },
          "distinct": true,
          "id": "6aa720ea5d0c8485525873f1e12811b7347c5c07",
          "message": "awslogs: allow default credential chain",
          "timestamp": "2025-12-03T08:47:04-08:00",
          "tree_id": "997286b146df8e9cf0a096b3f9e68a623fe267a2",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/6aa720ea5d0c8485525873f1e12811b7347c5c07"
        },
        "date": 1764780507325,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8233448477,
            "unit": "ns/op\t17978512 B/op\t   68524 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8233448477,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 17978512,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 68524,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "willmyrs@amazon.com",
            "name": "William Myers",
            "username": "willmyrs"
          },
          "committer": {
            "email": "willmyrs@amazon.com",
            "name": "William Myers",
            "username": "willmyrs"
          },
          "distinct": true,
          "id": "6fc6c15ae9229b402748c927ec18250eddc81b44",
          "message": "feat: pass splunk token in env variable\n\nThis change adds the option to pass the Splunk token to the shim-logger\nin the SPLUNK_TOKEN environment variable, in addition to the existing\ncommand line argument. Environment variables are generally more secure,\nand recommended over argv.",
          "timestamp": "2025-12-18T11:41:59-08:00",
          "tree_id": "f8d4a5dcf426d9f8742ec91e33ab3ce2e2e720d6",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/6fc6c15ae9229b402748c927ec18250eddc81b44"
        },
        "date": 1766087004363,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8699469160,
            "unit": "ns/op\t22743552 B/op\t   69008 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8699469160,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 22743552,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 69008,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "willmyrs@amazon.com",
            "name": "William Myers",
            "username": "willmyrs"
          },
          "committer": {
            "email": "willmyrs@amazon.com",
            "name": "William Myers",
            "username": "willmyrs"
          },
          "distinct": true,
          "id": "bcd9025d23ef1c05b792596bd48cdb34a00987a5",
          "message": "fix(ci): Resolve LocalStack startup failure in CI\n\nBump LocalStack from 2.2.0 to 3.8.1 and set IMAGE_NAME so LocalStack\nuses the already-pulled image directly instead of attempting a secondary\nDocker-in-Docker download that caused the container to crash on CI\nrunners.",
          "timestamp": "2026-03-27T11:01:11-07:00",
          "tree_id": "807b1884bff8cf90f13edd2bc486d7e2af182431",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/bcd9025d23ef1c05b792596bd48cdb34a00987a5"
        },
        "date": 1774634555830,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8375879504,
            "unit": "ns/op\t26346448 B/op\t   68609 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8375879504,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 26346448,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 68609,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nkpeters@amazon.com",
            "name": "Nick Peters"
          },
          "committer": {
            "email": "strategicpause@gmail.com",
            "name": "Nick Peters",
            "username": "strategicpause"
          },
          "distinct": true,
          "id": "a9984a2dc417ab97aea8d3551a06278cbec25e3c",
          "message": "perf: Reduce memory overhead via symbol stripping and pointer nil-out\n\nStrip debug symbols and DWARF info from the binary using -ldflags=\"-s -w\",\nreducing binary size by 33% (26 MiB to 17.5 MiB). Nil out dequeued message\npointers in the ring buffer to allow GC to reclaim them, reducing retained\nheap after drain from 107.6 MiB to 0.7 MiB.\n\nThe nil-out in Dequeue occurs after the message is copied to a local variable\nand before the slice is resliced, so the returned message is unaffected.\nExisting tests validate correct message delivery:\n- TestLogBufferEnqueueDequeue: asserts each dequeued message matches original\n- TestSendLogs: end-to-end pipe-to-destination content verification\n- TestPipeNotBroken: verifies message flow under intermittent Log failures\n\nFix pre-existing data race on ringBuffer.closedPipesCount and isClosed fields\naccessed from multiple goroutines without synchronization. Add closed() method\nthat reads isClosed under the mutex lock, and acquire the lock when updating\nclosedPipesCount and isClosed in saveLogMessagesToRingBuffer.\n\nFix pre-existing lint issues: unused parameters in setUID/setGID stubs\n(common_unspecified.go, common_windows.go) and integer overflow conversion\nwarning in readFromContainerPipe (common.go). Update golangci-lint from\nv1.54.0 to v1.62.2 for Go 1.24 compatibility.\n\nAdd scenario-based memory benchmark tests covering binary size, data\nintegrity through the ring buffer, pointer retention after drain, and\npeak heap under sustained throughput with slow destinations in both\nblocking and non-blocking modes.\n\nAdd memory optimization recommendations document covering these two\nimplemented changes and six future considerations.",
          "timestamp": "2026-04-22T12:05:41+09:00",
          "tree_id": "07c2a813d0ea47a70942d8b6d1d4353f8d666c86",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/a9984a2dc417ab97aea8d3551a06278cbec25e3c"
        },
        "date": 1776827234494,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8886845415,
            "unit": "ns/op\t25452784 B/op\t   69697 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8886845415,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 25452784,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 69697,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "aithal@amazon.com",
            "name": "Anirudh Aithal",
            "username": "aaithal"
          },
          "committer": {
            "email": "aithal@amazon.com",
            "name": "Anirudh Aithal",
            "username": "aaithal"
          },
          "distinct": true,
          "id": "e8076cb72767b8ecd3a738b182ba2754baac9b49",
          "message": "Address PR review comments\n\n* args.go: trim the inline GetString-everywhere rationale on\n  getJSONFileArgs (~30 lines) to a 3-line summary; move the full\n  rationale to a package-level doc comment, since it applies equally\n  to splunk/fluentd's existing GetString patterns and isn't\n  json-file-specific. (per JoseVillalta@)\n\n* e2e/jsonfile_test.go: drop the leading './' on jsonFileLogDir;\n  '../jsonfile-logs' reads cleaner and the './' was a no-op.\n  (per JoseVillalta@)\n\n* e2e/jsonfile_test.go: drop the redundant '<base>.gz' clause in\n  listLogFiles — '<base>.<anything>' already matches '<base>.2.gz'\n  via HasPrefix(name, baseName+'.'). (per JoseVillalta@)\n\n* e2e/jsonfile_test.go: add a non-blocking-mode buffer-pressure\n  spec (#7). Configures --mode=non-blocking --max-buffer-size=64k,\n  produces ~200 KiB of output, asserts the binary exits cleanly and\n  every line that lands in the file is a valid Docker envelope. The\n  spec exercises the NonBlockingMode wrapping in jsonfile.RunLogDriver\n  introduced by this PR. Doesn't assert specific drop counts (timing-\n  dependent). (per xxx0624@)",
          "timestamp": "2026-05-28T11:27:11-07:00",
          "tree_id": "1bf892da851fd0998f828052541c424bfc6c96b0",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/e8076cb72767b8ecd3a738b182ba2754baac9b49"
        },
        "date": 1779992914225,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 9097628662,
            "unit": "ns/op\t30466536 B/op\t   72901 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 9097628662,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 30466536,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 72901,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hoshmali@amazon.com",
            "name": "Hoshank Mali"
          },
          "committer": {
            "email": "xingzheng.cs@gmail.com",
            "name": "Xing",
            "username": "xxx0624"
          },
          "distinct": true,
          "id": "d5a1c0485ebe860217f4dccf9bf58650667e0aea",
          "message": "build: bump mapstructure/v2 to v2.4.0 to fix CVEs\n\nFixes GO-2025-3787 (GHSA-fv92-fjc5-jj9h) and GO-2025-3900\n(GHSA-2464-8j7c-4cjm), where sensitive information may leak in logs.\nGO-2025-3787 is reachable from the logger config-decoding path.\n\nVerified: make build and make test-unit pass; go directive unchanged.",
          "timestamp": "2026-06-12T14:02:26-07:00",
          "tree_id": "cc3b998d407bd0335591d9fba2560692b9de918f",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/d5a1c0485ebe860217f4dccf9bf58650667e0aea"
        },
        "date": 1781298240434,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8930070115,
            "unit": "ns/op\t30591304 B/op\t   72645 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8930070115,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 30591304,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 72645,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "aithal@amazon.com",
            "name": "Anirudh Aithal",
            "username": "aaithal"
          },
          "committer": {
            "email": "aithal@amazon.com",
            "name": "Anirudh Aithal",
            "username": "aaithal"
          },
          "distinct": true,
          "id": "443b7e52ef99e7bfd31b6b1e0c131c7118da6ef0",
          "message": "fix(jsonfile): Create per-container log directory before opening log file\n\nThe json-file driver receives a log path whose parent directory may not\nexist yet. Without this fix, dockerjsonfilelog.New() fails with\n\"no such file or directory\" and the container exits immediately.\n\nAdd os.MkdirAll on the parent directory of the log path before opening\nthe file. The directory is created with mode 02750 (setgid + owner rwx,\ngroup rx) so that subdirectories and files inherit the parent's group\nownership when the parent has the setgid bit set.",
          "timestamp": "2026-06-18T09:32:29-07:00",
          "tree_id": "1dbc878553dbc4a722181ff4d4b065655d319ff4",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/443b7e52ef99e7bfd31b6b1e0c131c7118da6ef0"
        },
        "date": 1781800439704,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8835899422,
            "unit": "ns/op\t22194024 B/op\t   74240 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8835899422,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 22194024,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 74240,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nkpeters@amazon.com",
            "name": "Nick Peters"
          },
          "committer": {
            "email": "strategicpause@gmail.com",
            "name": "Nick Peters",
            "username": "strategicpause"
          },
          "distinct": true,
          "id": "01067928a074a0ba208729de815f6d9d61cedcaf",
          "message": "chore: upgrade golangci-lint to v2.12.2 for Go 1.25 support\n\nUpgrade golangci-lint from v1.60.3 to v2.12.2 and migrate the config\nto v2 format. The previous version was built with Go 1.23 and cannot\nanalyze Go 1.25 code.\n\nChanges:\n- Migrate .golangci.yaml to v2 schema\n- Update GitHub Actions workflow to use golangci-lint-action v7\n- Remove unused //nolint:gosec directives (gosec no longer flags these)\n- Add //nolint:gosec where needed for G101 and G115 false positives",
          "timestamp": "2026-07-23T15:15:23-07:00",
          "tree_id": "26203753656b38eca1decae9d8eae945405be5e9",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/01067928a074a0ba208729de815f6d9d61cedcaf"
        },
        "date": 1784845010625,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 9275600170,
            "unit": "ns/op\t25624184 B/op\t   66486 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 9275600170,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 25624184,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 66486,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nkpeters@amazon.com",
            "name": "Nick Peters"
          },
          "committer": {
            "email": "strategicpause@gmail.com",
            "name": "Nick Peters",
            "username": "strategicpause"
          },
          "distinct": true,
          "id": "f11f0997e055bcee3fe86ef362e3007e8bf977a5",
          "message": "chore(deps): upgrade dependencies to fix vulncheck findings\n\nUpgrade github.com/containerd/containerd v1.7.29 to v1.7.34 to fix\nGO-2026-5378, GO-2026-5475, and GO-2026-5758.\n\nUpgrade github.com/aws/aws-sdk-go-v2/aws/protocol/eventstream v1.6.10\nto v1.7.14 to fix GO-2026-5764 (EventStream decoder DoS).\n\nUpgrade google.golang.org/grpc v1.72.2 to v1.82.1 to fix GO-2026-4762\n(authorization bypass via missing leading slash).\n\nUpgrade go.opentelemetry.io/otel v1.35.0 to v1.44.0 to fix GO-2026-5506\n(baggage header extraction DoS).",
          "timestamp": "2026-07-24T14:36:52-07:00",
          "tree_id": "f344bf93a4765eae2b83c60f4236e4a2350c24d1",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/f11f0997e055bcee3fe86ef362e3007e8bf977a5"
        },
        "date": 1784929101254,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8962465236,
            "unit": "ns/op\t19562480 B/op\t   66986 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8962465236,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 19562480,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 66986,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hoshmali@amazon.com",
            "name": "Hoshank Mali"
          },
          "committer": {
            "email": "55555210+sondavidb@users.noreply.github.com",
            "name": "David Son",
            "username": "sondavidb"
          },
          "distinct": true,
          "id": "2e530c1f13e5977f39e6413de147388d460f60a6",
          "message": "ci: lint with Go 1.27 and golangci-lint v2.14.0\n\ngolangci-lint v2.14.0 is built with go1.27.0, so the lint job can move\nto the latest Go release. No new findings with --build-tags e2e,unit.",
          "timestamp": "2026-10-12T18:59:18-04:00",
          "tree_id": "bdc220f1b42a2a26bccfb4ad6811e5a54c827fdc",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/2e530c1f13e5977f39e6413de147388d460f60a6"
        },
        "date": 1791847269692,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 8963787049,
            "unit": "ns/op\t18613664 B/op\t   64313 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 8963787049,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 18613664,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 64313,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "willmyrs@amazon.com",
            "name": "William Myers",
            "username": "willmyrs"
          },
          "committer": {
            "email": "willmyrs@amazon.com",
            "name": "William Myers",
            "username": "willmyrs"
          },
          "distinct": true,
          "id": "b17fca205151f4addaa6f691bcb2dca4f8fbf802",
          "message": "chore(deps): bump containerd/v2 and otel for CVEs\n\nBump github.com/containerd/containerd/v2 from v2.1.3 to v2.2.10 and\ngo.opentelemetry.io/otel{,/trace,/metric} from v1.44.0 to v1.47.0\nto fix CVE-2024-25621, CVE-2025-64329, CVE-2026-46680,\nCVE-2026-47262, CVE-2026-53488, CVE-2026-128085 and CVE-2026-128086.\n\ncontainerd v2.2.x requires runtime-spec v1.3.0, which the\ngithub.com/containerd/containerd v1 module does not build against,\nso move the remaining v1 imports to their v2 equivalents and drop\nthe v1 module. scripts/install-containerd now takes the daemon\nversion from the v2 module.",
          "timestamp": "2026-12-01T10:40:28-08:00",
          "tree_id": "0839825b0940964c68f6775b0cdff33b9460bfc4",
          "url": "https://github.com/aws/shim-loggers-for-containerd/commit/b17fca205151f4addaa6f691bcb2dca4f8fbf802"
        },
        "date": 1796150850218,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkFluentd",
            "value": 11357047117,
            "unit": "ns/op\t16503520 B/op\t   62735 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - ns/op",
            "value": 11357047117,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - B/op",
            "value": 16503520,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkFluentd - allocs/op",
            "value": 62735,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          }
        ]
      }
    ]
  }
}