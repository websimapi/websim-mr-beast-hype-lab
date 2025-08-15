import { jsxDEV } from "react/jsx-dev-runtime";
import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { WebsimSocket, useQuery } from "@websim/use-query";
const room = new WebsimSocket();
function usePresenceList() {
  const [peers, setPeers] = useState({});
  useEffect(() => {
    (async () => {
      await room.initialize();
      setPeers(room.peers);
      room.subscribePresence(() => setPeers({ ...room.peers }));
    })();
  }, []);
  return peers;
}
function predictStats(title) {
  const t = (title || "").toLowerCase();
  const baseCTR = 4 + Math.min(10, Math.max(0, title.length / 10));
  const baseRet = 30 + Math.min(25, Math.max(0, title.length / 4));
  const mr = t.includes("mrbeast") || t.includes("mr beast") || t.includes("mr. beast");
  const spike = mr ? 1.35 : 1;
  const lengthPenalty = title.length > 80 ? 0.85 : 1;
  const ctr = Math.min(25, baseCTR * spike * lengthPenalty);
  const ret = Math.min(78, baseRet * spike * lengthPenalty);
  const virality = Math.min(100, Math.round(ctr * 3 + ret * 0.8 + (mr ? 8 : 0)));
  return {
    mr,
    ctr: Math.round(ctr * 10) / 10,
    retention: Math.round(ret * 10) / 10,
    virality
  };
}
function TitleComposer({ onPublish, loading }) {
  const [text, setText] = useState("");
  const [useMr, setUseMr] = useState(true);
  const [thumbFile, setThumbFile] = useState(null);
  const composed = useMemo(() => {
    const t = useMr && !/mr.?beast/i.test(text) ? text + (text ? " " : "") + "ft. Mr Beast" : text;
    return t.trim();
  }, [text, useMr]);
  const stats = predictStats(composed);
  const [uploading, setUploading] = useState(false);
  async function publish() {
    let thumbnail_url = null;
    if (thumbFile) {
      try {
        setUploading(true);
        thumbnail_url = await window.websim.upload(thumbFile);
      } catch (e) {
        console.error(e);
        alert("Thumbnail upload failed. You can try again or publish without it.");
      } finally {
        setUploading(false);
      }
    }
    await onPublish({
      text: composed,
      mrbeast_mention: stats.mr,
      projected_ctr: stats.ctr,
      projected_retention: stats.retention,
      projected_virality: stats.virality,
      thumbnail_url
    });
    setText("");
    setThumbFile(null);
  }
  return /* @__PURE__ */ jsxDEV("div", { className: "panel", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "header", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "brand", children: "Mr Beast Hype Lab" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 80,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("span", { className: "badge", children: "Title A/B sandbox" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 81,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 79,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "subtitle", children: 'Investigate the "Mr Beast" effect. Prototype titles, see projected uplift, and publish to the shared feed.' }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 83,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid", children: [
      /* @__PURE__ */ jsxDEV("div", { children: [
        /* @__PURE__ */ jsxDEV("div", { className: "row", style: { marginBottom: 8 }, children: /* @__PURE__ */ jsxDEV(
          "input",
          {
            className: "input",
            placeholder: "Enter your banger title\u2026",
            value: text,
            onChange: (e) => setText(e.target.value)
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 88,
            columnNumber: 13
          },
          this
        ) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 87,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "row", style: { justifyContent: "space-between" }, children: [
          /* @__PURE__ */ jsxDEV("label", { className: "row", style: { gap: 10 }, children: [
            /* @__PURE__ */ jsxDEV("input", { type: "checkbox", checked: useMr, onChange: (e) => setUseMr(e.target.checked) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 97,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "small", children: "Auto-inject \u201CMr Beast\u201D" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 98,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 96,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("label", { className: "row btn btn-secondary", htmlFor: "thumb", children: [
            /* @__PURE__ */ jsxDEV("input", { id: "thumb", type: "file", accept: "image/*", style: { display: "none" }, onChange: (e) => setThumbFile(e.target.files?.[0] ?? null) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 101,
              columnNumber: 15
            }, this),
            thumbFile ? "Thumbnail added" : "Add thumbnail"
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 100,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 95,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 86,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "panel", style: { background: "#fff" }, children: [
        /* @__PURE__ */ jsxDEV("div", { className: "row", style: { justifyContent: "space-between" }, children: [
          /* @__PURE__ */ jsxDEV("div", { className: "small", children: "Composed" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 109,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "badge", children: stats.mr ? "Mr Beast detected" : "No Mr Beast" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 110,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 108,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { style: { fontWeight: 700, margin: "6px 0 10px" }, children: composed || "\u2014" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 112,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "kpi", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "card", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "label", children: "Projected CTR" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 116,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "value", children: [
              stats.ctr,
              "%"
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 117,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "gauge", children: /* @__PURE__ */ jsxDEV("span", { style: { width: `${Math.min(100, stats.ctr * 4)}%` } }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 118,
              columnNumber: 38
            }, this) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 118,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 115,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "card", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "label", children: "Avg. Retention" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 121,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "value", children: [
              stats.retention,
              "%"
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 122,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "gauge", children: /* @__PURE__ */ jsxDEV("span", { style: { width: `${stats.retention}%` } }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 123,
              columnNumber: 38
            }, this) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 123,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 120,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "card", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "label", children: "Virality Score" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 126,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "value", children: stats.virality }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 127,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "gauge", children: /* @__PURE__ */ jsxDEV("span", { style: { width: `${stats.virality}%` } }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 128,
              columnNumber: 38
            }, this) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 128,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 125,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 114,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "row", style: { marginTop: 12, justifyContent: "flex-end", gap: 8 }, children: [
          /* @__PURE__ */ jsxDEV("button", { className: "btn btn-secondary", onClick: () => navigator.clipboard.writeText(composed || ""), disabled: !composed, children: "Copy title" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 133,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("button", { className: "btn", onClick: publish, disabled: !composed || loading || uploading, children: uploading ? "Uploading\u2026" : loading ? "Publishing\u2026" : "Publish to feed" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 134,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 132,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 107,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 85,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 78,
    columnNumber: 5
  }, this);
}
function Feed() {
  const { data: rows, loading } = useQuery(room.query(`
    with like_counts as (
      select r.title_id, count(distinct r.user_id) as like_count
      from public.reaction_v1 r
      group by r.title_id
    )
    select
      t.id, t.text, t.mrbeast_mention, t.projected_ctr, t.projected_retention, t.projected_virality, t.thumbnail_url,
      t.created_at, u.username, coalesce(lc.like_count, 0) as like_count
    from public.title_v1 t
    join public.user u on (u.id = t.user_id)
    left join like_counts lc on (lc.title_id = t.id)
    order by t.created_at desc
  `));
  const [liking, setLiking] = useState({});
  const [likedIds, setLikedIds] = useState(/* @__PURE__ */ new Set());
  useEffect(() => {
    (async () => {
      const me = await window.websim.getCurrentUser();
      const mine = await room.query(
        `select r.id, r.title_id from public.reaction_v1 r where r.user_id = $1`,
        [me.id]
      ).getOnce?.() || [];
      const set = new Set(mine.map((r) => r.title_id));
      setLikedIds(set);
    })();
  }, []);
  async function toggleLike(titleId) {
    const me = await window.websim.getCurrentUser();
    const key = `${me.id}-${titleId}`;
    const isLiked = likedIds.has(titleId);
    setLiking((s) => ({ ...s, [titleId]: true }));
    try {
      if (isLiked) {
        await room.collection("reaction_v1").delete(key);
        const next = new Set(likedIds);
        next.delete(titleId);
        setLikedIds(next);
      } else {
        await room.collection("reaction_v1").upsert({ id: key, title_id: titleId });
        const next = new Set(likedIds);
        next.add(titleId);
        setLikedIds(next);
      }
    } catch (e) {
      console.error(e);
      alert("Unable to update like.");
    } finally {
      setLiking((s) => ({ ...s, [titleId]: false }));
    }
  }
  if (loading) return /* @__PURE__ */ jsxDEV("div", { className: "small", children: "Loading feed\u2026" }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 199,
    columnNumber: 23
  }, this);
  return /* @__PURE__ */ jsxDEV("div", { className: "feed", children: rows.map((r) => /* @__PURE__ */ jsxDEV("div", { className: "item", children: [
    /* @__PURE__ */ jsxDEV("img", { className: "avatar", alt: "avatar", src: `https://images.websim.com/avatar/${r.username}` }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 204,
      columnNumber: 11
    }, this),
    /* @__PURE__ */ jsxDEV("div", { children: [
      /* @__PURE__ */ jsxDEV("div", { className: "title", children: r.text }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 206,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "meta", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "badge", children: r.mrbeast_mention ? "Mr Beast" : "No MB" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 208,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: [
          "CTR ",
          r.projected_ctr,
          "%"
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 209,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: [
          "Ret ",
          r.projected_retention,
          "%"
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 210,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: [
          "V ",
          r.projected_virality
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 211,
          columnNumber: 15
        }, this),
        r.thumbnail_url ? /* @__PURE__ */ jsxDEV("span", { className: "small", children: "\u2022 thumbnail added" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 212,
          columnNumber: 34
        }, this) : null
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 207,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 205,
      columnNumber: 11
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { display: "grid", gap: 8, justifyItems: "end" }, children: [
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          className: `like ${likedIds.has(r.id) ? "liked" : ""}`,
          onClick: () => toggleLike(r.id),
          disabled: !!liking[r.id],
          title: likedIds.has(r.id) ? "Unlike" : "Like",
          children: [
            /* @__PURE__ */ jsxDEV("span", { children: "\u2764" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 222,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: r.like_count }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 223,
              columnNumber: 15
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "<stdin>",
          lineNumber: 216,
          columnNumber: 13
        },
        this
      ),
      r.thumbnail_url ? /* @__PURE__ */ jsxDEV("a", { className: "small", href: r.thumbnail_url, target: "_blank", rel: "noreferrer", children: "View thumbnail" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 226,
        columnNumber: 15
      }, this) : null
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 215,
      columnNumber: 11
    }, this)
  ] }, r.id, true, {
    fileName: "<stdin>",
    lineNumber: 203,
    columnNumber: 9
  }, this)) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 201,
    columnNumber: 5
  }, this);
}
function PresenceBar() {
  const peers = usePresenceList();
  const list = Object.values(peers || {});
  return /* @__PURE__ */ jsxDEV("div", { className: "panel", style: { marginTop: 12 }, children: [
    /* @__PURE__ */ jsxDEV("div", { className: "row", style: { justifyContent: "space-between" }, children: [
      /* @__PURE__ */ jsxDEV("div", { className: "small", children: "Live collaborators" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 241,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "badge", children: [
        list.length,
        " online"
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 242,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 240,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "presence", style: { marginTop: 8 }, children: list.map((p, i) => /* @__PURE__ */ jsxDEV("img", { alt: p.username, title: p.username, src: p.avatarUrl }, i, false, {
      fileName: "<stdin>",
      lineNumber: 246,
      columnNumber: 11
    }, this)) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 244,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 239,
    columnNumber: 5
  }, this);
}
function App() {
  const { data: titles, loading: publishing } = useQuery(room.collection("title_v1"));
  async function publishTitle(payload) {
    await room.collection("title_v1").upsert(payload);
  }
  return /* @__PURE__ */ jsxDEV("div", { className: "container", children: [
    /* @__PURE__ */ jsxDEV(TitleComposer, { onPublish: publishTitle, loading: publishing }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 262,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(PresenceBar, {}, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 263,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("hr", { className: "sep" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 264,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "row", style: { justifyContent: "space-between", marginBottom: 8 }, children: [
      /* @__PURE__ */ jsxDEV("div", { className: "brand", style: { fontSize: 18 }, children: "Community Feed" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 266,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "small", children: [
        (titles || []).length,
        " titles posted"
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 267,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 265,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(Feed, {}, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 269,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "small", style: { marginTop: 16 }, children: "Note: This is a playful simulator exploring the \u201CMr Beast\u201D naming effect. Projections are synthetic and for fun." }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 270,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 261,
    columnNumber: 5
  }, this);
}
const root = createRoot(document.getElementById("root"));
root.render(/* @__PURE__ */ jsxDEV(App, {}, void 0, false, {
  fileName: "<stdin>",
  lineNumber: 278,
  columnNumber: 13
}));
