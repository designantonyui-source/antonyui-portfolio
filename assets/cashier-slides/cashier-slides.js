// \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), s = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {
		get: ((e) => i[e]).bind(null, d),
		enumerable: !(s = n(i, d)) || s.enumerable
	});
	return e;
}, c = (n, r, o) => (o = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n)), l = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.for("react.view_transition"), m = Symbol.iterator;
	function h(e) {
		return typeof e != "object" || !e ? null : (e = m && e[m] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var g = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, _ = Object.assign, v = {};
	function y(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	y.prototype.isReactComponent = {}, y.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, y.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function b() {}
	b.prototype = y.prototype;
	function x(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	var S = x.prototype = new b();
	S.constructor = x, _(S, y.prototype), S.isPureReactComponent = !0;
	var C = Array.isArray;
	function w() {}
	var T = {
		H: null,
		A: null,
		T: null,
		S: null
	}, E = Object.prototype.hasOwnProperty;
	function D(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function O(e, t) {
		return D(e.type, t, e.props);
	}
	function k(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function A(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var j = /\/+/g;
	function M(e, t) {
		return typeof e == "object" && e && e.key != null ? A("" + e.key) : t.toString(36);
	}
	function N(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(w, w) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function P(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, P(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + M(e, 0) : a, C(o) ? (i = "", c != null && (i = c.replace(j, "$&/") + "/"), P(o, r, i, "", function(e) {
			return e;
		})) : o != null && (k(o) && (o = O(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(j, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (C(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + M(a, u), c += P(a, r, i, s, o);
		else if (u = h(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + M(a, u++), c += P(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return P(N(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function F(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return P(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function ee(e) {
		if (e._status === -1) {
			var t = e._result, n = t();
			n.then(function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = t, n.status === void 0 && (n.status = "fulfilled", n.value = t));
			}, function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = t, n.status === void 0 && (n.status = "rejected", n.reason = t));
			}), e._status === -1 && (e._status = 0, e._result = n);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var te = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	};
	function ne(e) {
		var t = T.T, n = {};
		n.types = t === null ? null : t.types, T.T = n;
		try {
			var r = e(), i = T.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(w, te);
		} catch (e) {
			te(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), T.T = t;
		}
	}
	function I(e) {
		var t = T.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else ne(I.bind(null, e));
	}
	var re = {
		map: F,
		forEach: function(e, t, n) {
			F(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return F(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return F(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!k(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = re, e.Component = y, e.Fragment = r, e.Profiler = a, e.PureComponent = x, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = T, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return T.H.useMemoCache(e);
		}
	}, e.addTransitionType = I, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = _({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !E.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return D(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) E.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return D(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = k, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: ee
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = ne, e.unstable_useCacheRefresh = function() {
		return T.H.useCacheRefresh();
	}, e.use = function(e) {
		return T.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return T.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return T.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return T.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return T.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return T.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return T.H.useEffectEvent(e);
	}, e.useId = function() {
		return T.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return T.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return T.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return T.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return T.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return T.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return T.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return T.H.useRef(e);
	}, e.useState = function(e) {
		return T.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return T.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return T.H.useTransition();
	}, e.version = "19.3.1";
})), u = /* @__PURE__ */ o(((e, t) => {
	t.exports = l();
})), d = /* @__PURE__ */ o(((e) => {
	function t(e, t) {
		var n = e.length;
		e.push(t);
		a: for (; 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break a;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break a;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, S || (S = !0, O());
			else {
				var t = n(l);
				t !== null && j(x, t.startTime - e);
			}
		}
	}
	var S = !1, C = -1, w = 5, T = -1;
	function E() {
		return g ? !0 : !(e.unstable_now() - T < w);
	}
	function D() {
		if (g = !1, S) {
			var t = e.unstable_now();
			T = t;
			var i = !0;
			try {
				a: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						b: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && E());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break b;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && j(x, u.startTime - t), i = !1;
							}
						}
						break a;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? O() : S = !1;
			}
		}
	}
	var O;
	if (typeof y == "function") O = function() {
		y(D);
	};
	else if (typeof MessageChannel < "u") {
		var k = new MessageChannel(), A = k.port2;
		k.port1.onmessage = D, O = function() {
			A.postMessage(null);
		};
	} else O = function() {
		_(D, 0);
	};
	function j(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : w = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 1073741823;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, j(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, O()))), r;
	}, e.unstable_shouldYield = E, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), f = /* @__PURE__ */ o(((e, t) => {
	t.exports = d();
})), p = /* @__PURE__ */ o(((e) => {
	var t = u();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal"), o = Symbol.for("react.recoverable"), s = Symbol.for("react.optimistic_key");
	function c(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: a,
			key: r == null ? null : r === s ? s : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var l = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function d(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.browser = function(e) {
		return {
			$$typeof: o,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return c(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = l.T, n = i.p;
		try {
			if (l.T = null, i.p = 2, e) return e();
		} finally {
			l.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = d(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = d(t.as, t.crossOrigin);
					i.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
					});
				}
			} else t ?? i.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = d(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = d(t.as, t.crossOrigin);
				i.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
				});
			} else i.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return l.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return l.H.useHostTransitionStatus();
	}, e.version = "19.3.1";
})), m = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = p();
})), h = /* @__PURE__ */ o(((e) => {
	var t = f(), n = u(), r = m();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function o(e) {
		for (var t = e, n = t; n && !n.alternate;) t = n, t.flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function s(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function l(e) {
		if (o(e) !== e) throw Error(i(188));
	}
	function d(e) {
		var t = e.alternate;
		if (!t) {
			if (t = o(e), t === null) throw Error(i(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var a = n.return;
			if (a === null) break;
			var s = a.alternate;
			if (s === null) {
				if (r = a.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (a.child === s.child) {
				for (s = a.child; s;) {
					if (s === n) return l(a), e;
					if (s === r) return l(a), t;
					s = s.sibling;
				}
				throw Error(i(188));
			}
			if (n.return !== r.return) n = a, r = s;
			else {
				for (var c = !1, u = a.child; u;) {
					if (u === n) {
						c = !0, n = a, r = s;
						break;
					}
					if (u === r) {
						c = !0, r = a, n = s;
						break;
					}
					u = u.sibling;
				}
				if (!c) {
					for (u = s.child; u;) {
						if (u === n) {
							c = !0, n = s, r = a;
							break;
						}
						if (u === r) {
							c = !0, r = s, n = a;
							break;
						}
						u = u.sibling;
					}
					if (!c) throw Error(i(189));
				}
			}
			if (n.alternate !== r) throw Error(i(190));
		}
		if (n.tag !== 3) throw Error(i(188));
		return n.stateNode.current === n ? e : t;
	}
	function p(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = p(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function h(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && h(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function g(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function _(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function v(e) {
		var t = [null, null], n = g(e);
		return n === null || y(t, e, n.child, { foundSelf: !1 }), t;
	}
	function y(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && y(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function b(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(i(559));
		}
	}
	var x = null, S = null;
	function C(e, t, n) {
		return e === n || e === t && (x = e, !0);
	}
	function w(e, t, n) {
		return e === n ? (S = e, !1) : e === t && (S !== null && (x = e), !0);
	}
	function T(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function E(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var D = Object.assign, O = Symbol.for("react.element"), k = Symbol.for("react.transitional.element"), A = Symbol.for("react.portal"), j = Symbol.for("react.fragment"), M = Symbol.for("react.strict_mode"), N = Symbol.for("react.profiler"), P = Symbol.for("react.consumer"), F = Symbol.for("react.context"), ee = Symbol.for("react.forward_ref"), te = Symbol.for("react.suspense"), ne = Symbol.for("react.suspense_list"), I = Symbol.for("react.memo"), re = Symbol.for("react.lazy"), L = Symbol.for("react.activity"), ie = Symbol.for("react.legacy_hidden"), ae = Symbol.for("react.memo_cache_sentinel"), oe = Symbol.for("react.view_transition"), se = Symbol.for("react.recoverable"), R = Symbol.iterator;
	function ce(e) {
		return typeof e != "object" || !e ? null : (e = R && e[R] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var le = Symbol.for("react.client.reference");
	function ue(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === le ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case j: return "Fragment";
			case N: return "Profiler";
			case M: return "StrictMode";
			case te: return "Suspense";
			case ne: return "SuspenseList";
			case L: return "Activity";
			case oe: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case A: return "Portal";
			case F: return e.displayName || "Context";
			case P: return (e._context.displayName || "Context") + ".Consumer";
			case ee:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case I: return t = e.displayName || null, t === null ? ue(e.type) || "Memo" : t;
			case re:
				t = e._payload, e = e._init;
				try {
					return ue(e(t));
				} catch {}
		}
		return null;
	}
	var de = Array.isArray, z = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, fe = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, pe = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, me = [], he = -1;
	function ge(e) {
		return { current: e };
	}
	function _e(e) {
		0 > he || (e.current = me[he], me[he] = null, he--);
	}
	function ve(e, t) {
		he++, me[he] = e.current, e.current = t;
	}
	var ye = ge(null), be = ge(null), xe = ge(null), Se = ge(null);
	function Ce(e, t) {
		switch (ve(xe, t), ve(be, e), ve(ye, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? up(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = up(t), e = dp(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		_e(ye), ve(ye, e);
	}
	function B() {
		_e(ye), _e(be), _e(xe);
	}
	function we(e) {
		var t = e.memoizedState;
		t !== null && (sh._currentValue = t.memoizedState, ve(Se, e)), t = ye.current;
		var n = dp(t, e.type);
		t !== n && (ve(be, e), ve(ye, n));
	}
	function V(e) {
		be.current === e && (_e(ye), _e(be)), Se.current === e && (_e(Se), sh._currentValue = pe);
	}
	var Te, Ee;
	function De(e) {
		if (Te === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			Te = t && t[1] || "", Ee = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + Te + e + Ee;
	}
	var Oe = !1;
	function ke(e, t) {
		if (!e || Oe) return "";
		Oe = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			Oe = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? De(n) : "";
	}
	function Ae(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return De(e.type);
			case 16: return De("Lazy");
			case 13: return e.child !== t && t !== null ? De("Suspense Fallback") : De("Suspense");
			case 19: return De("SuspenseList");
			case 0:
			case 15: return ke(e.type, !1);
			case 11: return ke(e.type.render, !1);
			case 1: return ke(e.type, !0);
			case 31: return De("Activity");
			case 30: return De("ViewTransition");
			default: return "";
		}
	}
	function je(e) {
		try {
			var t = "", n = null;
			do
				t += Ae(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Me = Object.prototype.hasOwnProperty, Ne = t.unstable_scheduleCallback, Pe = t.unstable_cancelCallback, Fe = t.unstable_shouldYield, Ie = t.unstable_requestPaint, Le = t.unstable_now, Re = t.unstable_getCurrentPriorityLevel, ze = t.unstable_ImmediatePriority, Be = t.unstable_UserBlockingPriority, Ve = t.unstable_NormalPriority, He = t.unstable_LowPriority, Ue = t.unstable_IdlePriority, We = t.log, Ge = t.unstable_setDisableYieldValue, Ke = null, qe = null;
	function Je(e) {
		if (typeof We == "function" && Ge(e), qe && typeof qe.setStrictMode == "function") try {
			qe.setStrictMode(Ke, e);
		} catch {}
	}
	var Ye = Math.clz32 ? Math.clz32 : Qe, Xe = Math.log, Ze = Math.LN2;
	function Qe(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Xe(e) / Ze | 0) | 0;
	}
	var $e = 256, et = 262144, tt = 4194304;
	function nt(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 134217728: return 134217728;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 1073741824: return 0;
			default: return e;
		}
	}
	function rt(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 134217727;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = nt(n))) : i = nt(o) : i = nt(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = nt(n))) : i = nt(o)) : i = nt(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function it(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function at(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - Ye(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function ot(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return -1;
			case 67108864:
			case 134217728:
			case 268435456:
			case 536870912:
			case 1073741824: return -1;
			default: return -1;
		}
	}
	function st() {
		var e = tt;
		return tt <<= 1, !(tt & 62914560) && (tt = 4194304), e;
	}
	function ct(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function lt(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function ut(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - Ye(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && dt(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function dt(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - Ye(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
	}
	function ft(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - Ye(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function pt(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : mt(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function mt(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 134217728;
				break;
			default: e = 0;
		}
		return e;
	}
	function ht(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
	}
	function gt() {
		var e = fe.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : Ch(e.type)) : e;
	}
	function _t(e, t) {
		var n = fe.p;
		try {
			return fe.p = e, t();
		} finally {
			fe.p = n;
		}
	}
	var vt = Math.random().toString(36).slice(2), yt = "__reactFiber$" + vt, bt = "__reactProps$" + vt, H = "__reactContainer$" + vt, xt = "__reactEvents$" + vt, St = "__reactListeners$" + vt, Ct = "__reactHandles$" + vt, wt = "__reactResources$" + vt, Tt = "__reactMarker$" + vt, Et = "__reactLoad$" + vt;
	function Dt(e) {
		delete e[yt], delete e[bt], delete e[St], delete e[Ct];
	}
	function Ot(e) {
		var t;
		if (t = e[yt]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[H] || n[yt]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = fm(e); e !== null;) {
					if (n = e[yt]) return n;
					e = fm(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function kt(e) {
		if (e = e[yt] || e[H]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function U(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function At(e) {
		var t = e[wt];
		return t ||= e[wt] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function jt(e) {
		e[Tt] = !0;
	}
	function Mt(e) {
		e[Et] = void 0;
	}
	var Nt = /* @__PURE__ */ new Set(), Pt = {};
	function Ft(e, t) {
		It(e, t), It(e + "Capture", t);
	}
	function It(e, t) {
		for (Pt[e] = t, e = 0; e < t.length; e++) Nt.add(t[e]);
	}
	var Lt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Rt = {}, zt = {};
	function W(e) {
		return Me.call(zt, e) ? !0 : Me.call(Rt, e) ? !1 : Lt.test(e) ? zt[e] = !0 : (Rt[e] = !0, !1);
	}
	var Bt = !1;
	function Vt() {
		var e = Bt;
		return Bt = !1, e;
	}
	function G(e, t, n) {
		if (W(t)) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function Ht(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function Ut(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function Wt(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined": return e;
			case "object": return e;
			default: return "";
		}
	}
	function Gt(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function Kt(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function qt(e) {
		if (!e._valueTracker) {
			var t = Gt(e) ? "checked" : "value";
			e._valueTracker = Kt(e, t, "" + e[t]);
		}
	}
	function Jt(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = Gt(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	var Yt = /[\n"\\]/g;
	function Xt(e) {
		return e.replace(Yt, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function Zt(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Wt(t)) : e.value !== "" + Wt(t) && (e.value = "" + Wt(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : $t(e, Wt(n)) : o === "number" && e.value == t ? $t(e, Wt(e.value)) : $t(e, Wt(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Wt(s) : e.removeAttribute("name");
	}
	function Qt(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				qt(e);
				return;
			}
			n = n == null ? "" : "" + Wt(n), t = t == null ? n : "" + Wt(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), qt(e);
	}
	function $t(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function en(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Wt(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function tn(e, t, n) {
		t != null && (t = "" + Wt(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + Wt(n);
	}
	function nn(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (de(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = Wt(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), qt(e);
	}
	function rn(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var an = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function on(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || an.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function sn(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", Bt = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (on(e, a, r), Bt = !0);
		} else for (var o in t) t.hasOwnProperty(o) && on(e, o, t[o]);
	}
	function cn(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var ln = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), un = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function dn(e) {
		return un.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function K() {}
	var fn = null;
	function pn(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var mn = null, hn = null;
	function gn(e) {
		var t = kt(e);
		if (t && (e = t.stateNode)) {
			var n = e[bt] || null;
			a: switch (e = t.stateNode, t.type) {
				case "input":
					if (Zt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + Xt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[bt] || null;
								if (!a) throw Error(i(90));
								Zt(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && Jt(r);
					}
					break a;
				case "textarea":
					tn(e, n.value, n.defaultValue);
					break a;
				case "select": t = n.value, t != null && en(e, !!n.multiple, t, !1);
			}
		}
	}
	var _n = !1;
	function vn(e, t, n) {
		if (_n) return e(t, n);
		_n = !0;
		try {
			return e(t);
		} finally {
			if (_n = !1, (mn !== null || hn !== null) && (Ld(), mn && (t = mn, e = hn, hn = mn = null, gn(t), e))) for (t = 0; t < e.length; t++) gn(e[t]);
		}
	}
	function yn(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[bt] || null;
		if (r === null) return null;
		n = r[t];
		a: switch (t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break a;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var q = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, bn = !1;
	if (q) try {
		var xn = {};
		Object.defineProperty(xn, "passive", { get: function() {
			bn = !0;
		} }), window.addEventListener("test", xn, xn), window.removeEventListener("test", xn, xn);
	} catch {
		bn = !1;
	}
	var Sn = null, Cn = null, wn = null;
	function Tn() {
		if (wn) return wn;
		var e, t = Cn, n = t.length, r, i = "value" in Sn ? Sn.value : Sn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return wn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function En(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function Dn() {
		return !0;
	}
	function On() {
		return !1;
	}
	function kn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Dn : On, this.isPropagationStopped = On, this;
		}
		return D(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Dn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Dn);
			},
			persist: function() {},
			isPersistent: Dn
		}), t;
	}
	var An = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, jn = kn(An), Mn = D({}, An, {
		view: 0,
		detail: 0
	}), Nn = kn(Mn), Pn, Fn, In, Ln = D({}, Mn, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: qn,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== In && (In && e.type === "mousemove" ? (Pn = e.screenX - In.screenX, Fn = e.screenY - In.screenY) : Fn = Pn = 0, In = e), Pn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : Fn;
		}
	}), Rn = kn(Ln), J = kn(D({}, Ln, { dataTransfer: 0 })), zn = kn(D({}, Mn, { relatedTarget: 0 })), Bn = kn(D({}, An, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Vn = kn(D({}, An, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), Hn = kn(D({}, An, { data: 0 })), Un = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, Wn = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, Gn = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Kn(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = Gn[e]) ? !!t[e] : !1;
	}
	function qn() {
		return Kn;
	}
	var Jn = kn(D({}, Mn, {
		key: function(e) {
			if (e.key) {
				var t = Un[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = En(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Wn[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: qn,
		charCode: function(e) {
			return e.type === "keypress" ? En(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? En(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), Yn = kn(D({}, Ln, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), Xn = kn(D({}, An, { submitter: 0 })), Zn = kn(D({}, Mn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: qn
	})), Qn = kn(D({}, An, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), $n = kn(D({}, Ln, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), er = kn(D({}, An, {
		newState: 0,
		oldState: 0,
		source: 0
	})), tr = [
		9,
		13,
		27,
		32
	], nr = q && "CompositionEvent" in window, rr = null;
	q && "documentMode" in document && (rr = document.documentMode);
	var ir = q && "TextEvent" in window && !rr, ar = q && (!nr || rr && 8 < rr && 11 >= rr), or = " ", sr = !1;
	function cr(e, t) {
		switch (e) {
			case "keyup": return tr.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function lr(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var ur = !1;
	function dr(e, t) {
		switch (e) {
			case "compositionend": return lr(t);
			case "keypress": return t.which === 32 ? (sr = !0, or) : null;
			case "textInput": return e = t.data, e === or && sr ? null : e;
			default: return null;
		}
	}
	function fr(e, t) {
		if (ur) return e === "compositionend" || !nr && cr(e, t) ? (e = Tn(), wn = Cn = Sn = null, ur = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return ar && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var pr = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function mr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!pr[e.type] : t === "textarea";
	}
	function hr(e, t, n, r) {
		mn ? hn ? hn.push(r) : hn = [r] : mn = r, t = qf(t, "onChange"), 0 < t.length && (n = new jn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var gr = null, _r = null;
	function vr(e) {
		zf(e, 0);
	}
	function yr(e) {
		if (Jt(U(e))) return e;
	}
	function br(e, t) {
		if (e === "change") return t;
	}
	var xr = !1;
	if (q) {
		var Sr;
		if (q) {
			var Cr = "oninput" in document;
			if (!Cr) {
				var wr = document.createElement("div");
				wr.setAttribute("oninput", "return;"), Cr = typeof wr.oninput == "function";
			}
			Sr = Cr;
		} else Sr = !1;
		xr = Sr && (!document.documentMode || 9 < document.documentMode);
	}
	function Tr() {
		gr && (gr.detachEvent("onpropertychange", Er), _r = gr = null);
	}
	function Er(e) {
		if (e.propertyName === "value" && yr(_r)) {
			var t = [];
			hr(t, _r, e, pn(e)), vn(vr, t);
		}
	}
	function Dr(e, t, n) {
		e === "focusin" ? (Tr(), gr = t, _r = n, gr.attachEvent("onpropertychange", Er)) : e === "focusout" && Tr();
	}
	function Or(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return yr(_r);
	}
	function kr(e, t) {
		if (e === "click") return yr(t);
	}
	function Ar(e, t) {
		if (e === "input" || e === "change") return yr(t);
	}
	function jr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Y = typeof Object.is == "function" ? Object.is : jr;
	function Mr(e, t) {
		if (Y(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Me.call(t, i) || !Y(e[i], t[i])) return !1;
		}
		return !0;
	}
	function X(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function Nr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function Pr(e, t) {
		var n = Nr(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			a: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break a;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = Nr(n);
		}
	}
	function Fr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Fr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Ir(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = X(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = X(e.document);
		}
		return t;
	}
	function Lr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Rr = q && "documentMode" in document && 11 >= document.documentMode, zr = null, Br = null, Vr = null, Hr = !1;
	function Ur(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Hr || zr == null || zr !== X(r) || (r = zr, "selectionStart" in r && Lr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Vr && Mr(Vr, r) || (Vr = r, r = qf(Br, "onSelect"), 0 < r.length && (t = new jn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = zr)));
	}
	function Z(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var Wr = {
		animationend: Z("Animation", "AnimationEnd"),
		animationiteration: Z("Animation", "AnimationIteration"),
		animationstart: Z("Animation", "AnimationStart"),
		transitionrun: Z("Transition", "TransitionRun"),
		transitionstart: Z("Transition", "TransitionStart"),
		transitioncancel: Z("Transition", "TransitionCancel"),
		transitionend: Z("Transition", "TransitionEnd")
	}, Gr = {}, Kr = {};
	q && (Kr = document.createElement("div").style, "AnimationEvent" in window || (delete Wr.animationend.animation, delete Wr.animationiteration.animation, delete Wr.animationstart.animation), "TransitionEvent" in window || delete Wr.transitionend.transition);
	function qr(e) {
		if (Gr[e]) return Gr[e];
		if (!Wr[e]) return e;
		var t = Wr[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in Kr) return Gr[e] = t[n];
		return e;
	}
	var Jr = qr("animationend"), Yr = qr("animationiteration"), Xr = qr("animationstart"), Zr = qr("transitionrun"), Qr = qr("transitionstart"), $r = qr("transitioncancel"), ei = qr("transitionend"), ti = /* @__PURE__ */ new Map(), ni = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	ni.push("scrollEnd");
	function ri(e, t) {
		ti.set(e, t), Ft(t, [e]);
	}
	var ii = 0;
	function ai(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = vd.identifierPrefix;
		var n = ii++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function oi(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = Ed;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function si(e, t) {
		return e = oi(e), t = oi(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var ci = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, li = [], ui = 0, di = 0;
	function Q() {
		for (var e = ui, t = di = ui = 0; t < e;) {
			var n = li[t];
			li[t++] = null;
			var r = li[t];
			li[t++] = null;
			var i = li[t];
			li[t++] = null;
			var a = li[t];
			if (li[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && hi(n, i, a);
		}
	}
	function fi(e, t, n, r) {
		li[ui++] = e, li[ui++] = t, li[ui++] = n, li[ui++] = r, di |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function pi(e, t, n, r) {
		return fi(e, t, n, r), gi(e);
	}
	function mi(e, t) {
		return fi(e, null, null, t), gi(e);
	}
	function hi(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Ye(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function gi(e) {
		if (50 < Dd) throw Dd = 0, Od = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var _i = {};
	function vi(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function yi(e, t, n, r) {
		return new vi(e, t, n, r);
	}
	function bi(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function xi(e, t) {
		var n = e.alternate;
		return n === null ? (n = yi(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function Si(e, t) {
		e.flags &= 1206910978;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function Ci(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof r == "function") bi(r) && (s = 1);
		else if (typeof r == "string") s = qm(e, n, ye.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else a: switch (r) {
			case L: return e = yi(31, n, t, a), e.elementType = L, e.lanes = o, e;
			case j: return wi(n.children, a, o, t);
			case M:
				s = 8, a |= 24;
				break;
			case N: return e = yi(12, n, t, a | 2), e.elementType = N, e.lanes = o, e;
			case te: return e = yi(13, n, t, a), e.elementType = te, e.lanes = o, e;
			case ne: return e = yi(19, n, t, a), e.elementType = ne, e.lanes = o, e;
			case ie:
			case oe: return e = a | 32, e = yi(30, n, t, e), e.elementType = oe, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case F:
						s = 10;
						break a;
					case P:
						s = 9;
						break a;
					case ee:
						s = 11;
						break a;
					case I:
						s = 14;
						break a;
					case re:
						s = 16, r = null;
						break a;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = yi(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function wi(e, t, n, r) {
		return e = yi(7, e, r, t), e.lanes = n, e;
	}
	function Ti(e, t, n) {
		return e = yi(6, e, null, t), e.lanes = n, e;
	}
	function Ei(e) {
		var t = yi(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function Di(e, t, n) {
		return t = yi(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var Oi = /* @__PURE__ */ new WeakMap();
	function ki(e, t) {
		if (typeof e == "object" && e) {
			var n = Oi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: je(t)
			}, Oi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: je(t)
		};
	}
	var Ai = [], ji = 0, Mi = null, Ni = 0, Pi = [], Fi = 0, Ii = null, Li = 1, Ri = "";
	function zi(e, t) {
		Ai[ji++] = Ni, Ai[ji++] = Mi, Mi = e, Ni = t;
	}
	function Bi(e, t, n) {
		Pi[Fi++] = Li, Pi[Fi++] = Ri, Pi[Fi++] = Ii, Ii = e;
		var r = Li;
		e = Ri;
		var i = 32 - Ye(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Ye(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Li = 1 << 32 - Ye(t) + i | n << i | r, Ri = a + e;
		} else Li = 1 << a | n << i | r, Ri = e;
	}
	function Vi(e) {
		e.return !== null && (zi(e, 1), Bi(e, 1, 0));
	}
	function Hi(e) {
		for (; e === Mi;) Mi = Ai[--ji], Ai[ji] = null, Ni = Ai[--ji], Ai[ji] = null;
		for (; e === Ii;) Ii = Pi[--Fi], Pi[Fi] = null, Ri = Pi[--Fi], Pi[Fi] = null, Li = Pi[--Fi], Pi[Fi] = null;
	}
	function Ui(e, t) {
		Pi[Fi++] = Li, Pi[Fi++] = Ri, Pi[Fi++] = Ii, Li = t.id, Ri = t.overflow, Ii = e;
	}
	var Wi = null, Gi = null, Ki = !1, qi = null, Ji = !1, Yi = Error(i(519));
	function Xi(e) {
		throw na(ki(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), Yi;
	}
	function Zi(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[yt] = e, t[bt] = r, n) {
			case "dialog":
				Bf("cancel", t), Bf("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				Bf("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < Lf.length; n++) Bf(Lf[n], t);
				break;
			case "source":
				Bf("error", t);
				break;
			case "img":
			case "image":
			case "link":
				Bf("error", t), Bf("load", t);
				break;
			case "details":
				Bf("toggle", t);
				break;
			case "input":
				Bf("invalid", t), Qt(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Bf("invalid", t);
				break;
			case "textarea": Bf("invalid", t), nn(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || $f(t.textContent, n) ? (r.popover != null && (Bf("beforetoggle", t), Bf("toggle", t)), r.onScroll != null && Bf("scroll", t), r.onScrollEnd != null && Bf("scrollend", t), r.onClick != null && (t.onclick = K), t = !0) : t = !1, t || Xi(e, !0);
	}
	function Qi(e) {
		for (Wi = e.return; Wi;) switch (Wi.tag) {
			case 5:
			case 31:
			case 13:
				Ji = !1;
				return;
			case 27:
			case 3:
				Ji = !0;
				return;
			default: Wi = Wi.return;
		}
	}
	function $i(e) {
		if (e !== Wi) return !1;
		if (!Ki) return Qi(e), Ki = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || pp(e.type, e.memoizedProps)), n = !n), n && Gi && Xi(e), Qi(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			Gi = dm(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			Gi = dm(e);
		} else t === 27 ? (t = Gi, Sp(e.type) ? (e = um, um = null, Gi = e) : Gi = t) : Gi = Wi ? lm(e.stateNode.nextSibling) : null;
		return !0;
	}
	function ea() {
		Gi = Wi = null, Ki = !1;
	}
	function ta() {
		var e = qi;
		return e !== null && (ud === null ? ud = e : ud.push.apply(ud, e), qi = null), e;
	}
	function na(e) {
		qi === null ? qi = [e] : qi.push(e);
	}
	var ra = ge(null), ia = null, aa = null;
	function oa(e, t, n) {
		ve(ra, t._currentValue), t._currentValue = n;
	}
	function sa(e) {
		e._currentValue = ra.current, _e(ra);
	}
	function ca(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function la(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				a: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), ca(o.return, n, e), r || (s = null);
						break a;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), ca(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), ca(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (a = s.sibling, a !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function ua(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if (s = s.memoizedProps, s !== null) {
					var c = a.type;
					Y(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === Se.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [sh] : e.push(sh));
			}
			a = a.return;
		}
		return e !== null && la(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function da(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Y(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function fa(e) {
		ia = e, aa = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function pa(e) {
		return ha(ia, e);
	}
	function ma(e, t) {
		return ia === null && fa(e), ha(e, t);
	}
	function ha(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, aa === null) {
			if (e === null) throw Error(i(308));
			aa = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else aa = aa.next = t;
		return n;
	}
	var ga = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, _a = t.unstable_scheduleCallback, va = t.unstable_NormalPriority, ya = {
		$$typeof: F,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function ba() {
		return {
			controller: new ga(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function xa(e) {
		e.refCount--, e.refCount === 0 && _a(va, function() {
			e.controller.abort();
		});
	}
	function Sa(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var Ca = null;
	function wa(e) {
		var t = e.transitionTypes;
		return e.transitionTypes = null, t;
	}
	var Ta = null, Ea = 0, Da = 0, Oa = null;
	function ka(e, t) {
		if (Ta === null) {
			var n = Ta = [];
			Ea = 0, Da = Mf(), Oa = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return Ea++, t.then(Aa, Aa), t;
	}
	function Aa() {
		if (--Ea === 0 && (Ca = null, Ta !== null)) {
			Oa !== null && (Oa.status = "fulfilled");
			var e = Ta;
			Ta = null, Da = 0, Oa = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function ja(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var Ma = z.S;
	z.S = function(e, t) {
		if (pd = Le(), typeof t == "object" && t && typeof t.then == "function" && ka(e, t), Ca !== null) for (var n = yf; n !== null;) Sa(n, Ca), n = n.next;
		if (n = e.types, n !== null) {
			for (var r = yf; r !== null;) Sa(r, n), r = r.next;
			if (Da !== 0) {
				r = Ca, r === null && (r = Ca = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		Ma !== null && Ma(e, t);
	};
	var Na = ge(null);
	function Pa() {
		var e = Na.current;
		return e === null ? Ju.pooledCache : e;
	}
	function Fa(e, t) {
		t === null ? ve(Na, Na.current) : ve(Na, t.pool);
	}
	function Ia() {
		var e = Pa();
		return e === null ? null : {
			parent: ya._currentValue,
			pool: e
		};
	}
	var La = Error(i(460)), Ra = Error(i(474)), za = Error(i(542)), Ba = { then: function() {} };
	function Va(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function Ha(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(K, K), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, Ka(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(K, K);
				else {
					if (e = Ju, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, Ka(e), e;
				}
				throw Wa = t, La;
		}
	}
	function Ua(e) {
		try {
			var t = e._init;
			return t(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (Wa = e, La) : e;
		}
	}
	var Wa = null;
	function Ga() {
		if (Wa === null) throw Error(i(459));
		var e = Wa;
		return Wa = null, e;
	}
	function Ka(e) {
		if (e === La || e === za) throw Error(i(483));
	}
	var qa = null, Ja = 0;
	function Ya(e) {
		var t = Ja;
		return Ja += 1, qa === null && (qa = []), Ha(qa, e, t);
	}
	function Xa(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function Za(e, t) {
		throw t.$$typeof === O ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function Qa(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = xi(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 134217730, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 134217730), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = Ti(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === j ? (e = d(e, t, n.props.children, r, n.key), Xa(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === re && Ua(i) === t.type) ? (t = a(t, n.props), Xa(t, n), t.return = e, t) : (t = Ci(n.type, n.key, n.props, null, e.mode, r), Xa(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Di(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = wi(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = Ti("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case k: return n = Ci(t.type, t.key, t.props, null, e.mode, n), Xa(n, t), n.return = e, n;
					case A: return t = Di(t, e.mode, n), t.return = e, t;
					case re: return t = Ua(t), f(e, t, n);
				}
				if (de(t) || ce(t)) return t = wi(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, Ya(t), n);
				if (t.$$typeof === F) return f(e, ma(e, t), n);
				Za(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case k: return n.key === i ? l(e, t, n, r) : null;
					case A: return n.key === i ? u(e, t, n, r) : null;
					case re: return n = Ua(n), p(e, t, n, r);
				}
				if (de(n) || ce(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, Ya(n), r);
				if (n.$$typeof === F) return p(e, t, ma(e, n), r);
				Za(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case k: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case A: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case re: return r = Ua(r), m(e, t, n, r, i);
				}
				if (de(r) || ce(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, Ya(r), i);
				if (r.$$typeof === F) return m(e, t, n, ma(t, r), i);
				Za(t, r);
			}
			return null;
		}
		function h(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), Ki && zi(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return Ki && zi(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && (_ = g.alternate, _ !== null && d.delete(_.key === null ? h : _.key)), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), Ki && zi(i, h), l;
		}
		function g(a, s, c, l) {
			if (c == null) throw Error(i(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(a, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(a, h), Ki && zi(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return Ki && zi(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && h.delete(_.key === null ? g : _.key)), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), Ki && zi(a, g), u;
		}
		function _(e, r, o, c) {
			if (typeof o == "object" && o && o.type === j && o.key === null && o.props.ref === void 0 && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case k:
						a: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === j) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), Xa(c, o), c.return = e, e = c;
											break a;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === re && Ua(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), Xa(c, o), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === j ? (c = wi(o.props.children, e.mode, c, o.key), Xa(c, o), c.return = e, e = c) : (c = Ci(o.type, o.key, o.props, null, e.mode, c), Xa(c, o), c.return = e, e = c);
						}
						return s(e);
					case A:
						a: {
							for (l = o.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
										n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = Di(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case re: return o = Ua(o), _(e, r, o, c);
				}
				if (de(o)) return h(e, r, o, c);
				if (ce(o)) {
					if (l = ce(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return _(e, r, Ya(o), c);
				if (o.$$typeof === F) return _(e, r, ma(e, o), c);
				Za(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = Ti(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				Ja = 0;
				var i = _(e, t, n, r);
				return qa = null, i;
			} catch (t) {
				if (t === La || t === za) throw t;
				var a = yi(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var $a = Qa(!0), eo = Qa(!1), to = !1;
	function no(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function ro(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function io(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function ao(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, qu & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = gi(e), hi(e, null, n), t;
		}
		return fi(e, r, t, n), gi(e);
	}
	function oo(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, ft(e, n);
		}
	}
	function so(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var co = !1;
	function lo() {
		if (co) {
			var e = Oa;
			if (e !== null) throw e;
		}
	}
	function uo(e, t, n, r) {
		co = !1;
		var i = e.updateQueue;
		to = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (Xu & f) === f : (r & f) === f) {
					f !== 0 && f === Da && (co = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					a: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (m = h.payload, typeof m == "function") {
									d = m.call(g, d, f);
									break a;
								}
								d = m;
								break a;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, f = typeof m == "function" ? m.call(g, d, f) : m, f == null) break a;
								d = D({}, d, f);
								break a;
							case 2: to = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), id |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function fo(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function po(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) fo(n[e], t);
	}
	var mo = ge(null), ho = ge(0);
	function go(e, t) {
		e = nd, ve(ho, e), ve(mo, t), nd = e | t.baseLanes;
	}
	function _o() {
		ve(ho, nd), ve(mo, mo.current);
	}
	function vo() {
		nd = ho.current, _e(mo), _e(ho);
	}
	var yo = ge(null), bo = null;
	function xo(e) {
		var t = e.alternate;
		ve(Eo, Eo.current & 1), ve(yo, e), bo === null && (t === null || mo.current !== null || t.memoizedState !== null) && (bo = e);
	}
	function So(e) {
		ve(Eo, Eo.current), ve(yo, e), bo === null && (bo = e);
	}
	function Co(e) {
		e.tag === 22 ? (ve(Eo, Eo.current), ve(yo, e), bo === null && (bo = e)) : wo();
	}
	function wo() {
		ve(Eo, Eo.current), ve(yo, yo.current);
	}
	function To(e) {
		_e(yo), bo === e && (bo = null), _e(Eo);
	}
	var Eo = ge(0);
	function Do(e, t) {
		ve(yo, yo.current), ve(Eo, t);
	}
	function Oo(e) {
		_e(Eo), _e(yo), bo === e && (bo = null);
	}
	function ko(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || om(n) || sm(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var Ao = 0, jo = null, Mo = null, No = null, Po = !1, Fo = !1, Io = !1, Lo = 0, Ro = 0, zo = null, Bo = 0;
	function Vo() {
		throw Error(i(321));
	}
	function Ho(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Y(e[n], t[n])) return !1;
		return !0;
	}
	function Uo(e, t, n, r, i, a) {
		return Ao = a, jo = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, z.H = e === null || e.memoizedState === null ? oc : sc, Io = !1, a = n(r, i), Io = !1, Fo && (a = Go(t, n, r, i)), Wo(e), a;
	}
	function Wo(e) {
		z.H = ac;
		var t = Mo !== null && Mo.next !== null;
		if (Ao = 0, No = Mo = jo = null, Po = !1, Ro = 0, zo = null, t) throw Error(i(300));
		e === null || wc || (e = e.dependencies, e !== null && da(e) && (wc = !0));
	}
	function Go(e, t, n, r) {
		jo = e;
		var a = 0;
		do {
			if (Fo && (zo = null), Ro = 0, Fo = !1, 25 <= a) throw Error(i(301));
			if (a += 1, No = Mo = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			z.H = cc, o = t(n, r);
		} while (Fo);
		return o;
	}
	function Ko() {
		var e = z.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? $o(t) : t, e = e.useState()[0], (Mo === null ? null : Mo.memoizedState) !== e && (jo.flags |= 1024), t;
	}
	function qo() {
		var e = Lo !== 0;
		return Lo = 0, e;
	}
	function Jo(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function Yo(e) {
		if (Po) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			Po = !1;
		}
		Ao = 0, No = Mo = jo = null, Fo = !1, Ro = Lo = 0, zo = null;
	}
	function Xo() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return No === null ? jo.memoizedState = No = e : No = No.next = e, No;
	}
	function Zo() {
		if (Mo === null) {
			var e = jo.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = Mo.next;
		var t = No === null ? jo.memoizedState : No.next;
		if (t !== null) No = t, Mo = e;
		else {
			if (e === null) throw jo.alternate === null ? Error(i(467)) : Error(i(310));
			Mo = e, e = {
				memoizedState: Mo.memoizedState,
				baseState: Mo.baseState,
				baseQueue: Mo.baseQueue,
				queue: Mo.queue,
				next: null
			}, No === null ? jo.memoizedState = No = e : No = No.next = e;
		}
		return No;
	}
	function Qo() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function $o(e) {
		var t = Ro;
		return Ro += 1, zo === null && (zo = []), e = Ha(zo, e, t), t = jo, (No === null ? t.memoizedState : No.next) === null && (t = t.alternate, z.H = t === null || t.memoizedState === null ? oc : sc), e;
	}
	function es(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return $o(e);
			if (e.$$typeof === se) return;
			if (e.$$typeof === F) return pa(e);
		}
		throw Error(i(438, String(e)));
	}
	function ts(e) {
		var t = null, n = jo.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = jo.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = Qo(), jo.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ae;
		return t.index++, n;
	}
	function ns(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function rs(e) {
		return is(Zo(), Mo, e);
	}
	function is(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (Ao & f) === f : (Xu & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === Da && (d = !0);
					else if ((Ao & p) === p) {
						u = u.next, p === Da && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, jo.lanes |= p, id |= p;
					f = u.action, Io && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, jo.lanes |= f, id |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !Y(o, e.memoizedState) && (wc = !0, d && (n = Oa, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function as(e) {
		var t = Zo(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			Y(o, t.memoizedState) || (wc = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function os(e, t, n) {
		var r = jo, a = Zo(), o = Ki;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !Y((Mo || a).memoizedState, n);
		if (s && (a.memoizedState = n, wc = !0), a = a.queue, js(ls.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || No !== null && !!(No.memoizedState.tag & 1), Es(e ? 9 : 8, { destroy: void 0 }, cs.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, Ju === null) throw Error(i(349));
			o || Ao & 127 || ss(r, t, n);
		}
		return n;
	}
	function ss(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = jo.updateQueue, t === null ? (t = Qo(), jo.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function cs(e, t, n, r) {
		t.value = n, t.getSnapshot = r, us(t) && ds(e);
	}
	function ls(e, t, n) {
		return n(function() {
			us(t) && ds(e);
		});
	}
	function us(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Y(e, n);
		} catch {
			return !0;
		}
	}
	function ds(e) {
		var t = mi(e, 2);
		t !== null && Md(t, e, 2);
	}
	function fs(e) {
		var t = Xo();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), Io) {
				Je(!0);
				try {
					n();
				} finally {
					Je(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: ns,
			lastRenderedState: e
		}, t;
	}
	function ps(e, t, n, r) {
		return e.baseState = n, is(e, Mo, typeof r == "function" ? r : ns);
	}
	function ms(e, t, n, r, a) {
		if (nc(e)) throw Error(i(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			z.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, hs(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function hs(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = z.T, o = {};
			o.types = a === null ? null : a.types, z.T = o;
			try {
				var s = n(i, r), c = z.S;
				c !== null && c(o, s), gs(e, t, s);
			} catch (n) {
				vs(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), z.T = a;
			}
		} else try {
			a = n(i, r), gs(e, t, a);
		} catch (n) {
			vs(e, t, n);
		}
	}
	function gs(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			_s(e, t, n);
		}, function(n) {
			return vs(e, t, n);
		}) : _s(e, t, n);
	}
	function _s(e, t, n) {
		t.status = "fulfilled", t.value = n, ys(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, hs(e, n)));
	}
	function vs(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, ys(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function ys(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function bs(e, t) {
		return t;
	}
	function xs(e, t) {
		if (Ki) {
			var n = Ju.formState;
			if (n !== null) {
				a: {
					var r = jo;
					if (Ki) {
						if (Gi) {
							b: {
								for (var i = Gi, a = Ji; i.nodeType !== 8;) if (!a || (i = lm(i.nextSibling), i === null)) {
									i = null;
									break b;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								Gi = lm(i.nextSibling), r = i.data === "F!";
								break a;
							}
						}
						Xi(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = Xo(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: bs,
			lastRenderedState: t
		}, n.queue = r, n = $s.bind(null, jo, r), r.dispatch = n, r = fs(!1), a = tc.bind(null, jo, !1, r.queue), r = Xo(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = ms.bind(null, jo, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function Ss(e) {
		return Cs(Zo(), Mo, e);
	}
	function Cs(e, t, n) {
		if (t = is(e, t, bs)[0], e = rs(ns)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = $o(t);
		} catch (e) {
			throw e === La ? za : e;
		}
		else r = t;
		t = Zo();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (jo.flags |= 2048, Es(9, { destroy: void 0 }, ws.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function ws(e, t) {
		e.action = t;
	}
	function Ts(e) {
		var t = Zo(), n = Mo;
		if (n !== null) return Cs(t, n, e);
		Zo(), t = t.memoizedState, n = Zo();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function Es(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = jo.updateQueue, t === null && (t = Qo(), jo.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function Ds() {
		return Zo().memoizedState;
	}
	function Os(e, t, n, r) {
		var i = Xo();
		jo.flags |= e, i.memoizedState = Es(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function ks(e, t, n, r) {
		var i = Zo();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		Mo !== null && r !== null && Ho(r, Mo.memoizedState.deps) ? i.memoizedState = Es(t, a, n, r) : (jo.flags |= e, i.memoizedState = Es(1 | t, a, n, r));
	}
	function As(e, t) {
		Os(8390656, 8, e, t);
	}
	function js(e, t) {
		ks(2048, 8, e, t);
	}
	function Ms(e) {
		jo.flags |= 4;
		var t = jo.updateQueue;
		if (t === null) t = Qo(), jo.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function Ns(e) {
		var t = Zo().memoizedState;
		return Ms({
			ref: t,
			nextImpl: e
		}), function() {
			if (qu & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function Ps(e, t) {
		return ks(4, 2, e, t);
	}
	function Fs(e, t) {
		return ks(4, 4, e, t);
	}
	function Is(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function Ls(e, t, n) {
		n = n == null ? null : n.concat([e]), ks(4, 4, Is.bind(null, t, e), n);
	}
	function Rs() {}
	function zs(e, t) {
		var n = Zo();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && Ho(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function Bs(e, t) {
		var n = Zo();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && Ho(t, r[1])) return r[0];
		if (r = e(), Io) {
			Je(!0);
			try {
				e();
			} finally {
				Je(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function Vs(e, t, n) {
		return n === void 0 || Ao & 1073741824 && !(Xu & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Ad(), jo.lanes |= e, id |= e, n);
	}
	function Hs(e, t, n, r) {
		return Y(n, t) ? n : mo.current === null ? !(Ao & 106) || Ao & 1073741824 && !(Xu & 261930) ? (wc = !0, e.memoizedState = n) : (e = Ad(), jo.lanes |= e, id |= e, t) : (e = Vs(e, n, r), Y(e, t) || (wc = !0), e);
	}
	function Us(e, t, n, r, i) {
		var a = fe.p;
		fe.p = a !== 0 && 8 > a ? a : 8;
		var o = z.T, s = {};
		s.types = o === null ? null : o.types, z.T = s, tc(e, !1, t, n);
		try {
			var c = i(), l = z.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? ec(e, t, ja(c, r), kd(e)) : ec(e, t, r, kd(e));
		} catch (n) {
			ec(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, kd());
		} finally {
			fe.p = a, o !== null && s.types !== null && (o.types = s.types), z.T = o;
		}
	}
	function Ws() {}
	function Gs(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		var a = Ks(e).queue;
		Us(e, a, t, pe, n === null ? Ws : function() {
			return qs(e), n(r);
		});
	}
	function Ks(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: pe,
			baseState: pe,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: ns,
				lastRenderedState: pe
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: ns,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function qs(e) {
		var t = Ks(e);
		t.next === null && (t = e.alternate.memoizedState), ec(e, t.next.queue, {}, kd());
	}
	function Js() {
		return pa(sh);
	}
	function Ys() {
		return Zo().memoizedState;
	}
	function Xs() {
		return Zo().memoizedState;
	}
	function Zs(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = kd();
					e = io(n);
					var r = ao(t, e, n);
					r !== null && (Md(r, t, n), oo(r, t, n)), t = { cache: ba() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function Qs(e, t, n) {
		var r = kd();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, nc(e) ? rc(t, n) : (n = pi(e, t, n, r), n !== null && (Md(n, e, r), ic(n, t, r)));
	}
	function $s(e, t, n) {
		ec(e, t, n, kd());
	}
	function ec(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (nc(e)) rc(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Y(s, o)) return fi(e, t, i, 0), Ju === null && Q(), !1;
			} catch {}
			if (n = pi(e, t, i, r), n !== null) return Md(n, e, r), ic(n, t, r), !0;
		}
		return !1;
	}
	function tc(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: Mf(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, nc(e)) {
			if (t) throw Error(i(479));
		} else t = pi(e, n, r, 2), t !== null && Md(t, e, 2);
	}
	function nc(e) {
		var t = e.alternate;
		return e === jo || t !== null && t === jo;
	}
	function rc(e, t) {
		Fo = Po = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function ic(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, ft(e, n);
		}
	}
	var ac = {
		readContext: pa,
		use: es,
		useCallback: Vo,
		useContext: Vo,
		useEffect: Vo,
		useImperativeHandle: Vo,
		useLayoutEffect: Vo,
		useInsertionEffect: Vo,
		useMemo: Vo,
		useReducer: Vo,
		useRef: Vo,
		useState: Vo,
		useDebugValue: Vo,
		useDeferredValue: Vo,
		useTransition: Vo,
		useSyncExternalStore: Vo,
		useId: Vo,
		useHostTransitionStatus: Vo,
		useFormState: Vo,
		useActionState: Vo,
		useOptimistic: Vo,
		useMemoCache: Vo,
		useCacheRefresh: Vo,
		useEffectEvent: Vo
	}, oc = {
		readContext: pa,
		use: es,
		useCallback: function(e, t) {
			return Xo().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: pa,
		useEffect: As,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), Os(4194308, 4, Is.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return Os(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			Os(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = Xo();
			t = t === void 0 ? null : t;
			var r = e();
			if (Io) {
				Je(!0);
				try {
					e();
				} finally {
					Je(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = Xo();
			if (n !== void 0) {
				var i = n(t);
				if (Io) {
					Je(!0);
					try {
						n(t);
					} finally {
						Je(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = Qs.bind(null, jo, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = Xo();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = fs(e);
			var t = e.queue, n = $s.bind(null, jo, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: Rs,
		useDeferredValue: function(e, t) {
			return Vs(Xo(), e, t);
		},
		useTransition: function() {
			var e = fs(!1);
			return e = Us.bind(null, jo, e.queue, !0, !1), Xo().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = jo, a = Xo();
			if (Ki) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), Ju === null) throw Error(i(349));
				Xu & 127 || ss(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, As(ls.bind(null, r, o, e), [e]), r.flags |= 2048, Es(9, { destroy: void 0 }, cs.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = Xo(), t = Ju.identifierPrefix;
			if (Ki) {
				var n = Ri, r = Li;
				n = (r & ~(1 << 32 - Ye(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Lo++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = Bo++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: Js,
		useFormState: xs,
		useActionState: xs,
		useOptimistic: function(e) {
			var t = Xo();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = tc.bind(null, jo, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: ts,
		useCacheRefresh: function() {
			return Xo().memoizedState = Zs.bind(null, jo);
		},
		useEffectEvent: function(e) {
			var t = Xo(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (qu & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, sc = {
		readContext: pa,
		use: es,
		useCallback: zs,
		useContext: pa,
		useEffect: js,
		useImperativeHandle: Ls,
		useInsertionEffect: Ps,
		useLayoutEffect: Fs,
		useMemo: Bs,
		useReducer: rs,
		useRef: Ds,
		useState: function() {
			return rs(ns);
		},
		useDebugValue: Rs,
		useDeferredValue: function(e, t) {
			return Hs(Zo(), Mo.memoizedState, e, t);
		},
		useTransition: function() {
			var e = rs(ns)[0], t = Zo().memoizedState;
			return [typeof e == "boolean" ? e : $o(e), t];
		},
		useSyncExternalStore: os,
		useId: Ys,
		useHostTransitionStatus: Js,
		useFormState: Ss,
		useActionState: Ss,
		useOptimistic: function(e, t) {
			return ps(Zo(), Mo, e, t);
		},
		useMemoCache: ts,
		useCacheRefresh: Xs,
		useEffectEvent: Ns
	}, cc = {
		readContext: pa,
		use: es,
		useCallback: zs,
		useContext: pa,
		useEffect: js,
		useImperativeHandle: Ls,
		useInsertionEffect: Ps,
		useLayoutEffect: Fs,
		useMemo: Bs,
		useReducer: as,
		useRef: Ds,
		useState: function() {
			return as(ns);
		},
		useDebugValue: Rs,
		useDeferredValue: function(e, t) {
			var n = Zo();
			return Mo === null ? Vs(n, e, t) : Hs(n, Mo.memoizedState, e, t);
		},
		useTransition: function() {
			var e = as(ns)[0], t = Zo().memoizedState;
			return [typeof e == "boolean" ? e : $o(e), t];
		},
		useSyncExternalStore: os,
		useId: Ys,
		useHostTransitionStatus: Js,
		useFormState: Ts,
		useActionState: Ts,
		useOptimistic: function(e, t) {
			var n = Zo();
			return Mo === null ? (n.baseState = e, [e, n.queue.dispatch]) : ps(n, Mo, e, t);
		},
		useMemoCache: ts,
		useCacheRefresh: Xs,
		useEffectEvent: Ns
	};
	function lc(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : D({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var uc = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = kd(), i = io(r);
			i.payload = t, n != null && (i.callback = n), t = ao(e, i, r), t !== null && (Md(t, e, r), oo(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = kd(), i = io(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = ao(e, i, r), t !== null && (Md(t, e, r), oo(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = kd(), r = io(n);
			r.tag = 2, t != null && (r.callback = t), t = ao(e, r, n), t !== null && (Md(t, e, n), oo(t, e, n));
		}
	};
	function dc(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Mr(n, r) || !Mr(i, a) : !0;
	}
	function fc(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && uc.enqueueReplaceState(t, t.state, null);
	}
	function pc(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = D({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function mc(e) {
		ci(e);
	}
	function hc(e) {
		console.error(e);
	}
	function gc(e) {
		ci(e);
	}
	function _c(e, t) {
		try {
			var n = e.onUncaughtError;
			n(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function vc(e, t, n) {
		try {
			var r = e.onCaughtError;
			r(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function yc(e, t, n) {
		return n = io(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			_c(e, t);
		}, n;
	}
	function bc(e) {
		return e = io(e), e.tag = 3, e;
	}
	function xc(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				vc(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			vc(t, n, r), typeof i != "function" && (gd === null ? gd = /* @__PURE__ */ new Set([this]) : gd.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Sc(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && ua(t, n, a, !0), n = yo.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return bo === null ? Wd() : n.alternate === null && rd === 0 && (rd = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === Ba ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), pf(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === Ba ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), pf(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return pf(e, r, a), Wd(), !1;
		}
		if (Ki) return t = yo.current, t === null ? (r !== Yi && (t = Error(i(423), { cause: r }), na(ki(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = ki(r, n), a = yc(e.stateNode, r, a), so(e, a), rd !== 4 && (rd = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== Yi && (e = Error(i(422), { cause: r }), na(ki(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = ki(o, n), ld === null ? ld = [o] : ld.push(o), rd !== 4 && (rd = 2), t === null) return !0;
		r = ki(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = yc(n.stateNode, r, e), so(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (gd === null || !gd.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = bc(a), xc(a, e, n, r), so(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var Cc = Error(i(461)), wc = !1;
	function Tc(e, t, n, r) {
		t.child = e === null ? eo(t, null, n, r) : $a(t, e.child, n, r);
	}
	function Ec(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return fa(t), r = Uo(e, t, n, o, a, i), s = qo(), e !== null && !wc ? (Jo(e, t, i), el(e, t, i)) : (Ki && s && Vi(t), t.flags |= 1, Tc(e, t, r, i), t.child);
	}
	function Dc(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !bi(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, Oc(e, t, a, r, i)) : (e = Ci(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !tl(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? Mr : n, n(o, r) && e.ref === t.ref) return el(e, t, i);
		}
		return t.flags |= 1, e = xi(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function Oc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (Mr(a, r) && e.ref === t.ref) {
				if (wc = !1, t.pendingProps = r = a, tl(e, i)) e.flags & 131072 && (wc = !0);
				else return t.lanes = e.lanes, el(e, t, i);
			}
		}
		return Ic(e, t, n, r, i);
	}
	function kc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return jc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && Fa(t, a === null ? null : a.cachePool), a === null ? _o() : go(t, a), Co(t);
			else return r = t.lanes = 536870912, jc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && Fa(t, null), _o(), wo()) : (Fa(t, a.cachePool), go(t, a), wo(), t.memoizedState = null);
		return Tc(e, t, i, n), t.child;
	}
	function Ac(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function jc(e, t, n, r, i) {
		var a = Pa();
		return a = a === null ? null : {
			parent: ya._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && Fa(t, null), _o(), Co(t), e !== null && ua(e, t, r, !0), t.childLanes = i, null;
	}
	function Mc(e, t) {
		return t = Gc({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function Nc(e, t, n) {
		return $a(t, e.child, null, n), e = Mc(t, t.pendingProps), e.flags |= 2, To(t), t.memoizedState = null, e;
	}
	function Pc(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (Ki) {
				if (r.mode === "hidden") return e = Mc(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, Ac(null, e);
				if (So(t), (e = Gi) ? (e = am(e, Ji), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Ii === null ? null : {
						id: Li,
						overflow: Ri
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Ei(e), n.return = t, t.child = n, Wi = t, Gi = null)) : e = null, e === null) throw Xi(t);
				return t.lanes = 536870912, null;
			}
			return Mc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (So(t), a) {
				if (t.flags & 256) t.flags &= -257, t = Nc(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (wc || ua(e, t, n, !1), a = (n & e.childLanes) !== 0, wc || a) {
				if (mo.current === null) {
					if (r = Ju, r !== null && (s = pt(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, mi(e, s), Md(r, e, s), Cc;
					Wd();
				}
				t = Nc(e, t, n);
			} else e = o.treeContext, Gi = lm(s.nextSibling), Wi = t, Ki = !0, qi = null, Ji = !1, e !== null && Ui(t, e), t = Mc(t, r), t.flags |= 134221824;
			return t;
		}
		return e = xi(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function Fc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function Ic(e, t, n, r, i) {
		return fa(t), n = Uo(e, t, n, r, void 0, i), r = qo(), e !== null && !wc ? (Jo(e, t, i), el(e, t, i)) : (Ki && r && Vi(t), t.flags |= 1, Tc(e, t, n, i), t.child);
	}
	function Lc(e, t, n, r, i, a) {
		return fa(t), t.updateQueue = null, n = Go(t, r, n, i), Wo(e), r = qo(), e !== null && !wc ? (Jo(e, t, a), el(e, t, a)) : (Ki && r && Vi(t), t.flags |= 1, Tc(e, t, n, a), t.child);
	}
	function Rc(e, t, n, r, i) {
		if (fa(t), t.stateNode === null) {
			var a = _i, o = n.contextType;
			typeof o == "object" && o && (a = pa(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = uc, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, no(t), o = n.contextType, a.context = typeof o == "object" && o ? pa(o) : _i, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (lc(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && uc.enqueueReplaceState(a, a.state, null), uo(t, r, a, i), lo(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = pc(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = _i, typeof u == "object" && u && (o = pa(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && fc(t, a, r, o), to = !1;
			var f = t.memoizedState;
			a.state = f, uo(t, r, a, i), lo(), l = t.memoizedState, s || f !== l || to ? (typeof d == "function" && (lc(t, n, d, r), l = t.memoizedState), (c = to || dc(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, ro(e, t), o = t.memoizedProps, u = pc(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = _i, typeof l == "object" && l && (c = pa(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && fc(t, a, r, c), to = !1, f = t.memoizedState, a.state = f, uo(t, r, a, i), lo();
			var p = t.memoizedState;
			o !== d || f !== p || to || e !== null && e.dependencies !== null && da(e.dependencies) ? (typeof s == "function" && (lc(t, n, s, r), p = t.memoizedState), (u = to || dc(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && da(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, Fc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = $a(t, e.child, null, i), t.child = $a(t, null, n, i)) : Tc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = el(e, t, i), e;
	}
	function zc(e, t, n, r) {
		return ea(), t.flags |= 256, Tc(e, t, n, r), t.child;
	}
	var Bc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function Vc(e) {
		return {
			baseLanes: e,
			cachePool: Ia()
		};
	}
	function Hc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= sd), e;
	}
	function Uc(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(Eo.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (Ki) {
				if (i ? xo(t) : wo(), (e = Gi) ? (e = am(e, Ji), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Ii === null ? null : {
						id: Li,
						overflow: Ri
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Ei(e), n.return = t, t.child = n, Wi = t, Gi = null)) : e = null, e === null) throw Xi(t);
				return t.lanes = sm(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (wo(), i = t.mode, a = Gc({
				mode: "hidden",
				children: a
			}, i), r = wi(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = Vc(n), r.childLanes = Hc(e, o, n), t.memoizedState = Bc, Ac(null, r)) : (xo(t), Wc(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return qc(e, t, a, o, r, c, s, n);
		}
		return i ? (wo(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = xi(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 1206910976, c === null ? (i = wi(i, a, n, null), i.flags |= 2) : i = xi(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, Ac(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = Vc(n) : (a = i.cachePool, a === null ? a = Ia() : (s = ya._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = Hc(e, o, n), t.memoizedState = Bc, Ac(e.child, r)) : (xo(t), n = e.child, e = n.sibling, n = xi(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function Wc(e, t) {
		return t = Gc({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function Gc(e, t) {
		return e = yi(22, e, null, t), e.lanes = 0, e;
	}
	function Kc(e, t, n) {
		return $a(t, e.child, null, n), e = Wc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function qc(e, t, n, r, a, o, s, c) {
		if (n) return t.flags & 256 ? (xo(t), t.flags &= -257, Kc(e, t, c)) : t.memoizedState === null ? (wo(), o = a.fallback, s = t.mode, a = Gc({
			mode: "visible",
			children: a.children
		}, s), o = wi(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, $a(t, e.child, null, c), a = t.child, a.memoizedState = Vc(c), a.childLanes = Hc(e, r, c), t.memoizedState = Bc, Ac(null, a)) : (wo(), t.child = e.child, t.flags |= 128, null);
		if (xo(t), sm(o)) {
			if (r = o.nextSibling && o.nextSibling.dataset, r) var l = r.dgst;
			return r = l, r !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, na({
				value: a,
				source: null,
				stack: null
			})), Kc(e, t, c);
		}
		if (wc || ua(e, t, c, !1), r = (c & e.childLanes) !== 0, wc || r) {
			if (mo.current !== null) return Kc(e, t, c);
			if (r = Ju, r !== null && (a = pt(r, c), a !== 0 && a !== s.retryLane)) throw s.retryLane = a, mi(e, a), Md(r, e, a), Cc;
			return om(o) || Wd(), Kc(e, t, c);
		}
		return om(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, Gi = lm(o.nextSibling), Wi = t, Ki = !0, qi = null, Ji = !1, e !== null && Ui(t, e), t = Wc(t, a.children), t.flags |= 134221824, t);
	}
	function Jc(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), ca(e.return, t, n);
	}
	function Yc(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && ko(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function Xc(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function Zc(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function Qc(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = Eo.current;
		if (t.flags & 128) return Do(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, Do(t, o), i === "backwards" && e !== null ? (Zc(e), Tc(e, t, r, n), Zc(e)) : Tc(e, t, r, n), r = Ki ? Ni : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && Jc(e, n, t);
			else if (e.tag === 19) Jc(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break a;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break a;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "backwards":
				n = Yc(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, Zc(t)), Xc(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && ko(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				Xc(t, !0, n, null, a, r);
				break;
			case "together":
				Xc(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: n = Yc(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Xc(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function $c(e, t, n) {
		var r = t.pendingProps;
		return oa(t, t.type, r.value), Tc(e, t, r.children, n), t.child;
	}
	function el(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), id |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (ua(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = xi(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = xi(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function tl(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && da(e)));
	}
	function nl(e, t, n) {
		switch (t.tag) {
			case 3:
				Ce(t, t.stateNode.containerInfo), oa(t, ya, e.memoizedState.cache), ea();
				break;
			case 27:
			case 5:
				we(t);
				break;
			case 4:
				Ce(t, t.stateNode.containerInfo);
				break;
			case 10:
				oa(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, So(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return xo(t), t.flags |= 128, null;
					r = ua(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? Uc(e, t, n) : (xo(t), e = el(e, t, n), e === null ? null : e.sibling);
				}
				xo(t);
				break;
			case 19:
				if (t.flags & 128) return Qc(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (ua(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return Qc(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Do(t, Eo.current), r) break;
				return null;
			case 22: return t.lanes = 0, kc(e, t, n, t.pendingProps);
			case 24: oa(t, ya, e.memoizedState.cache);
		}
		return el(e, t, n);
	}
	function rl(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) wc = !0;
			else {
				if (!tl(e, n) && !(t.flags & 128)) return wc = !1, nl(e, t, n);
				wc = !!(e.flags & 131072);
			}
		} else wc = !1, Ki && t.flags & 1048576 && Bi(t, Ni, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				a: {
					var r = t.pendingProps;
					if (e = Ua(t.elementType), t.type = e, typeof e == "function") bi(e) ? (r = pc(e, r), t.tag = 1, t = Rc(null, t, e, r, n)) : (t.tag = 0, t = Ic(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === ee) {
								t.tag = 11, t = Ec(null, t, e, r, n);
								break a;
							}
							if (a === I) {
								t.tag = 14, t = Dc(null, t, e, r, n);
								break a;
							}
							if (a === F) {
								t.tag = 10, t.type = e, t = $c(null, t, n);
								break a;
							}
						}
						throw t = ue(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return Ic(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = pc(r, t.pendingProps), Rc(e, t, r, a, n);
			case 3:
				a: {
					if (Ce(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, ro(e, t), uo(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, oa(t, ya, r), r !== o.cache && la(t, [ya], n, !0), lo(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = zc(e, t, r, n);
							break a;
						}
						if (r !== a) {
							a = ki(Error(i(424)), t), na(a), t = zc(e, t, r, n);
							break a;
						}
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (Gi = lm(e.firstChild), Wi = t, Ki = !0, qi = null, Ji = !0, n = eo(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 134221824, n = n.sibling;
					} else {
						if (ea(), r === a) {
							t = el(e, t, n);
							break a;
						}
						Tc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return Fc(e, t), e === null ? (n = Nm(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : Ki || (t.stateNode = fp(t.type, t.pendingProps, xe.current, t)) : t.memoizedState = Nm(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return we(t), e === null && Ki && (r = t.stateNode = hm(t.type, t.pendingProps, xe.current), Wi = t, Ji = !0, a = Gi, Sp(t.type) ? (um = a, Gi = lm(r.firstChild)) : Gi = a), Tc(e, t, t.pendingProps.children, n), Fc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && Ki && ((a = r = Gi) && (r = rm(r, t.type, t.pendingProps, Ji), r === null ? a = !1 : (t.stateNode = r, Wi = t, Gi = lm(r.firstChild), Ji = !1, a = !0)), a || Xi(t)), we(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, pp(a, o) ? r = null : s !== null && pp(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = Uo(e, t, Ko, null, null, n), sh._currentValue = a), Fc(e, t), Tc(e, t, r, n), t.child;
			case 6: return e === null && Ki && ((e = n = Gi) && (n = im(n, t.pendingProps, Ji), n === null ? e = !1 : (t.stateNode = n, Wi = t, Gi = null, e = !0)), e || Xi(t)), null;
			case 13: return Uc(e, t, n);
			case 4: return Ce(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = $a(t, null, r, n) : Tc(e, t, r, n), t.child;
			case 11: return Ec(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, Fc(e, t), Tc(e, t, r, n), t.child;
			case 8: return Tc(e, t, t.pendingProps.children, n), t.child;
			case 12: return Tc(e, t, t.pendingProps.children, n), t.child;
			case 10: return $c(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, fa(t), a = pa(a), r = r(a), t.flags |= 1, Tc(e, t, r, n), t.child;
			case 14: return Dc(e, t, t.type, t.pendingProps, n);
			case 15: return Oc(e, t, t.type, t.pendingProps, n);
			case 19: return Qc(e, t, n);
			case 31: return Pc(e, t, n);
			case 22: return kc(e, t, n, t.pendingProps);
			case 24: return fa(t), r = pa(ya), e === null ? (a = Pa(), a === null && (a = Ju, o = ba(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, no(t), oa(t, ya, a)) : ((e.lanes & n) !== 0 && (ro(e, t), uo(t, null, null, n), lo()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, oa(t, ya, r), r !== a.cache && la(t, [ya], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), oa(t, ya, r))), Tc(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), r = t.pendingProps, r.name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : Ki && Vi(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : Fc(e, t), Tc(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function il(e) {
		e.flags |= 4;
	}
	function al(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? Jm(t, r) : Jm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (Vd()) e.flags |= 8192;
				else throw Wa = Ba, Ra;
			}
		} else e.flags &= -16777217;
	}
	function ol(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Ym(t)) {
			if (Vd()) e.flags |= 8192;
			else throw Wa = Ba, Ra;
		}
	}
	function sl(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : st(), e.lanes |= t, cd |= t);
	}
	function cl(e, t) {
		if (!Ki) switch (e.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function ll(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 1206910976, r |= i.flags & 1206910976, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function ul(e, t, n) {
		var r = t.pendingProps;
		switch (Hi(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return ll(t), null;
			case 1: return ll(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), sa(ya), B(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && ($i(t) ? il(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, ta())), ll(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (il(t), o === null ? (ll(t), al(t, a, null, r, n)) : (ll(t), ol(t, o))) : o ? o === e.memoizedState ? (ll(t), t.flags &= -16777217) : (il(t), ll(t), ol(t, o)) : (e = e.memoizedProps, e !== r && il(t), ll(t), al(t, a, e, r, n)), null;
			case 27:
				if (V(t), n = xe.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && il(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return ll(t), t.subtreeFlags &= -33554433, null;
					}
					e = ye.current, $i(t) ? Zi(t, e) : (e = hm(a, r, n), t.stateNode = e, il(t));
				}
				return ll(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (V(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && il(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return ll(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = ye.current, $i(t)) Zi(t, o);
					else {
						var s = lp(xe.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[yt] = t, o[bt] = r;
						a: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break a;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break a;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						t.stateNode = o;
						a: switch (np(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break a;
							case "img":
								r = !0;
								break a;
							default: r = !1;
						}
						r && il(t);
					}
				}
				return ll(t), t.subtreeFlags &= -33554433, al(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && il(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = xe.current, $i(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = Wi, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[yt] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || $f(e.nodeValue, n)), e || Xi(t, !0);
					} else e = lp(e).createTextNode(r), e[yt] = t, t.stateNode = e;
				}
				return ll(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = $i(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[yt] = t;
						} else ea(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						ll(t), e = !1;
					} else n = ta(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (To(t), t) : (To(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return ll(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = $i(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[yt] = t;
						} else ea(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						ll(t), a = !1;
					} else a = ta(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (To(t), t) : (To(t), null);
				}
				return To(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), sl(t, t.updateQueue), ll(t), null);
			case 4: return B(), e === null && Uf(t.stateNode.containerInfo), t.flags |= 67108864, ll(t), null;
			case 10: return sa(t.type), ll(t), null;
			case 19:
				if (Oo(t), r = t.memoizedState, r === null) return ll(t), null;
				if (a = !!(t.flags & 128), o = r.rendering, o === null) {
					if (a) cl(r, !1);
					else {
						if (rd !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (o = ko(e), o !== null) {
								for (t.flags |= 128, cl(r, !1), e = o.updateQueue, t.updateQueue = e, sl(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) Si(n, e), n = n.sibling;
								return Do(t, Eo.current & 1 | 2), Ki && zi(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && Le() > md && (t.flags |= 128, a = !0, cl(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if (e = ko(o), e !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, sl(t, e), cl(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !Ki) return ll(t), null;
						} else 2 * Le() - r.renderingStartTime > md && n !== 536870912 && (t.flags |= 128, a = !0, cl(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				if (r.tail !== null) {
					e = r.tail;
					a: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break a;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Le(), e.sibling = null, o = Eo.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || Ki ? Do(t, o) : (n = o, ve(yo, t), ve(Eo, n), bo === null && (bo = t)), Ki && zi(t, r.treeForkCount), e;
				}
				return ll(t), null;
			case 22:
			case 23: return To(t), vo(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (ll(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ll(t), n = t.updateQueue, n !== null && sl(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && _e(Na), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), sa(ya), ll(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, ll(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function dl(e, t) {
		switch (Hi(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return sa(ya), B(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return V(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (To(t), t.alternate === null) throw Error(i(340));
					ea();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (To(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					ea();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return Oo(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return B(), null;
			case 10: return sa(t.type), null;
			case 22:
			case 23: return To(t), vo(), e !== null && _e(Na), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return sa(ya), null;
			case 25: return null;
			default: return null;
		}
	}
	function fl(e, t) {
		switch (Hi(t), t.tag) {
			case 3:
				sa(ya), B();
				break;
			case 26:
			case 27:
			case 5:
				V(t);
				break;
			case 4:
				B();
				break;
			case 31:
				t.memoizedState !== null && To(t);
				break;
			case 13:
				To(t);
				break;
			case 19:
				Oo(t);
				break;
			case 10:
				sa(t.type);
				break;
			case 22:
			case 23:
				To(t), vo(), e !== null && _e(Na);
				break;
			case 24: sa(ya);
		}
	}
	function pl(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			ff(t, t.return, e);
		}
	}
	function ml(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								ff(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			ff(t, t.return, e);
		}
	}
	function hl(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				po(t, n);
			} catch (t) {
				ff(e, e.return, t);
			}
		}
	}
	function gl(e, t, n) {
		n.props = pc(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			ff(e, t, n);
		}
	}
	function _l(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						var i = e.stateNode, a = ai(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = Pp(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new Fp(e);
							h(e.child, !1, Qp, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			ff(e, t, n);
		}
	}
	function vl(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				ff(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				ff(e, t, n);
			}
			else n.current = null;
		}
	}
	function yl(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) em(e.stateNode, t[n]);
	}
	function bl(e) {
		for (var t = e.return; t !== null && (Cl(t) && em(e.stateNode, t.stateNode), !Sl(t));) t = t.return;
	}
	function xl(e) {
		for (var t = e.return; t !== null && (Cl(t) && tm(e.stateNode, t.stateNode), !Sl(t));) t = t.return;
	}
	function Sl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function Cl(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function wl(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			a: switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break a;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			ff(e, e.return, t);
		}
	}
	function Tl(e, t, n) {
		try {
			var r = e.stateNode;
			ip(r, e.type, n, t), r[bt] = t;
		} catch (t) {
			ff(e, e.return, t);
		}
	}
	function El(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Sp(e.type) || e.tag === 4;
	}
	function Dl(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || El(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Sp(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Ol(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = K)), yl(e, r), Bt = !0;
		else if (i !== 4 && (i === 27 && (yl(e, r), r = null, Sp(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (Ol(e, t, n, r), e = e.sibling; e !== null;) Ol(e, t, n, r), e = e.sibling;
	}
	function kl(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), yl(e, r), Bt = !0;
		else if (i !== 4 && (i === 27 && (yl(e, r), r = null, Sp(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (kl(e, t, n, r), e = e.sibling; e !== null;) kl(e, t, n, r), e = e.sibling;
	}
	function Al(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			np(t, r, n), t[yt] = e, t[bt] = n;
		} catch (t) {
			ff(e, e.return, t);
		}
	}
	var jl = !1, Ml = null;
	function Nl(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (jl = !0);
	}
	var Pl = null;
	function Fl() {
		var e = Pl;
		return Pl = null, e;
	}
	var Il = 0;
	function Ll(e, t, n, r, i) {
		return Il = 0, Rl(e.child, t, n, r, i);
	}
	function Rl(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = Op(o);
					r.push(s), s.view && (a = !0);
				} else a || Op(o).view && (a = !0);
				jl = !0, Tp(o, Il === 0 ? t : t + "_" + Il, n), Il++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || Rl(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function zl(e, t) {
		for (; e !== null;) e.tag === 5 ? Ep(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || zl(e.child, t), e = e.sibling;
	}
	function Bl(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (Bl(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				t = si(t.default, t.share), t !== "none" && (Ll(e, n, t, null, !1) || zl(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function Vl(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = ai(r, n), a = si(r.default, n.paired ? r.share : r.enter);
			a === "none" ? Bl(e) : Ll(e, i, a, null, !1) ? (Bl(e), n.paired || t || jd(e, r.onEnter)) : zl(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Vl(e, t), e = e.sibling;
		else Bl(e);
	}
	function Hl(e) {
		if (Ml !== null && Ml.size !== 0) {
			var t = Ml;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = si(n.default, n.share);
								if (a !== "none" && (Ll(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, jd(e, n.onShare)) : zl(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					Hl(e);
				}
				e = e.sibling;
			}
		}
	}
	function Ul(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = ai(t, e.stateNode), r = Ml === null ? void 0 : Ml.get(n), i = si(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (Ll(e, n, i, null, !1) ? r === void 0 ? jd(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, Ml.delete(n), jd(e, t.onShare)) : zl(e.child, !1)), Ml !== null && Hl(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Ul(e), e = e.sibling;
		else Ml !== null && Hl(e);
	}
	function Wl(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = ai(t, e.stateNode);
				t = si(t.default, t.update), e.flags &= -5, t !== "none" && Ll(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && Wl(e);
			e = e.sibling;
		}
	}
	function Gl(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, zl(e.child, !1));
				}
				Gl(e);
			}
			e = e.sibling;
		}
	}
	function Kl(e) {
		if (e.tag === 30) e.stateNode.paired = null, zl(e.child, !1), Gl(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Kl(e), e = e.sibling;
		else Gl(e);
	}
	function ql(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? zl(e.child, !1) : e.subtreeFlags & 33554432 && ql(e), e = e.sibling;
	}
	function Jl(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && Il < a.length) {
					var l = a[Il], u = Op(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && Tp(c, Il === 0 ? n : n + "_" + Il, i), s && e.flags & 4 || (Pl === null && (Pl = []), Pl.push(c, Il === 0 ? r : r + "_" + Il, t.memoizedProps)), Il++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : Jl(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function Yl(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = ai(n, r), a = si(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(kp);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				Il = 0, i = Jl(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || jd(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && Yl(e, t);
			e = e.sibling;
		}
	}
	var Xl = !1, Zl = !1, Ql = !1, $l = !1, eu = typeof WeakSet == "function" ? WeakSet : Set, tu = null, nu = !1, ru = !1, iu = !1, au = !1;
	function ou(e, t, n) {
		if (e = e.containerInfo, sp = gh, e = Ir(e), Lr(e)) {
			if ("selectionStart" in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else a: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break a;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					b: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break b;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (cp = {
			focusedElem: e,
			selectionRange: r
		}, gh = !1, n = (n & 335544064) === n, tu = t, t = n ? 9270 : 1024; tu !== null;) {
			if (e = tu, n && (r = e.deletions, r !== null)) for (a = 0; a < r.length; a++) n && Ul(r[a]);
			if (e.alternate === null && e.flags & 2) n && Nl(e), su(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && Ul(r), su(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && Nl(e), su(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, tu = r) : (n && Wl(e), su(n));
			}
		}
		Ml = null;
	}
	function su(e) {
		for (; tu !== null;) {
			var t = tu, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = pc(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							ff(t, t.return, e);
						}
					}
					break;
				case 3:
					if (a & 1024) {
						if (r = t.stateNode.containerInfo, n = r.nodeType, n === 9) nm(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								nm(r);
								break;
							default: r.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = ai(r.memoizedProps, r.stateNode), a = t.memoizedProps, a = si(a.default, a.update), a !== "none" && Ll(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if (r = t.sibling, r !== null) {
				r.return = t.return, tu = r;
				break;
			}
			tu = t.return;
		}
	}
	function cu(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				Ou(e, n), r & 4 && pl(5, n);
				break;
			case 1:
				if (Ou(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						ff(n, n.return, e);
					}
					else {
						var i = pc(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							ff(n, n.return, e);
						}
					}
				}
				r & 64 && hl(n), r & 512 && _l(n, n.return);
				break;
			case 3:
				if (Ou(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
							t = n.child.stateNode;
							break;
						case 1: t = n.child.stateNode;
					}
					try {
						po(e, t);
					} catch (e) {
						ff(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && Al(n);
			case 26:
			case 5:
				Ou(e, n), t === null && r & 4 && wl(n), r & 512 && _l(n, n.return);
				break;
			case 12:
				Ou(e, n);
				break;
			case 31:
				Ou(e, n), r & 4 && _u(e, n);
				break;
			case 13:
				Ou(e, n), r & 4 && vu(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = gf.bind(null, n), cm(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || Xl, !r) {
					var a = t !== null && t.memoizedState !== null || Zl;
					t = Xl, i = Zl, Xl = r, (Zl = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), Au(e, n, r)) : Ou(e, n), Xl = t, Zl = i;
				}
				break;
			case 30:
				Ou(e, n), r & 512 && _l(n, n.return);
				break;
			case 7: r & 512 && _l(n, n.return);
			default: Ou(e, n);
		}
	}
	function lu(e, t) {
		for (e = e.child; e !== null;) uu(e, t), e = e.sibling;
	}
	function uu(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
						i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
					}
				} catch (t) {
					ff(e, e.return, t);
				}
				du(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, Bt = !0;
				} catch (t) {
					ff(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? wp(s, !0) : wp(e.stateNode, !1);
				} catch (t) {
					ff(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && lu(e, t);
				break;
			default: lu(e, t);
		}
	}
	function du(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			a: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						uu(n, r);
						break a;
					case 22:
						n.memoizedState === null && du(n, r);
						break a;
					default: du(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function fu(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, fu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Dt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var pu = null, mu = !1;
	function hu(e, t, n) {
		for (n = n.child; n !== null;) gu(e, t, n), n = n.sibling;
	}
	function gu(e, t, n) {
		if (qe && typeof qe.onCommitFiberUnmount == "function") try {
			qe.onCommitFiberUnmount(Ke, n);
		} catch {}
		switch (n.tag) {
			case 26:
				Zl || vl(n, t), hu(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Zl && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				Zl || vl(n, t), xl(n);
				var r = pu, i = mu;
				Sp(n.type) && (pu = n.stateNode, mu = !1), hu(e, t, n), gm(n.stateNode, n.type, n.memoizedProps), pu = r, mu = i;
				break;
			case 5: Zl || vl(n, t), xl(n);
			case 6:
				if (n.tag === 6 && xl(n), r = pu, i = mu, pu = null, hu(e, t, n), pu = r, mu = i, pu !== null) {
					if (mu) try {
						(pu.nodeType === 9 ? pu.body : pu.nodeName === "HTML" ? pu.ownerDocument.body : pu).removeChild(n.stateNode), Bt = !0;
					} catch (e) {
						ff(n, t, e);
					}
					else try {
						pu.removeChild(n.stateNode), Bt = !0;
					} catch (e) {
						ff(n, t, e);
					}
				}
				break;
			case 18:
				pu !== null && (mu ? (e = pu, Cp(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Hh(e)) : Cp(pu, n.stateNode));
				break;
			case 4:
				r = pu, i = mu, pu = n.stateNode.containerInfo, mu = !0, hu(e, t, n), pu = r, mu = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				ml(2, n, t), Zl || ml(4, n, t), hu(e, t, n);
				break;
			case 1:
				Zl || (vl(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && gl(n, t, r)), hu(e, t, n);
				break;
			case 21:
				hu(e, t, n);
				break;
			case 22:
				Zl = (r = Zl) || n.memoizedState !== null, hu(e, t, n), Zl = r;
				break;
			case 30:
				vl(n, t), hu(e, t, n);
				break;
			case 7:
				Zl || vl(n, t), hu(e, t, n);
				break;
			default: hu(e, t, n);
		}
	}
	function _u(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Hh(e);
			} catch (e) {
				ff(t, t.return, e);
			}
		}
	}
	function vu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Hh(e);
		} catch (e) {
			ff(t, t.return, e);
		}
	}
	function yu(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new eu()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new eu()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function bu(e, t) {
		var n = yu(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = _f.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function xu(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			a: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (Sp(l.type)) {
							pu = l.stateNode, mu = !1;
							break a;
						}
						break;
					case 5:
						pu = l.stateNode, mu = !1;
						break a;
					case 3:
					case 4:
						pu = l.stateNode.containerInfo, mu = !0;
						break a;
				}
				l = l.return;
			}
			if (pu === null) throw Error(i(160));
			gu(s, c, o), pu = null, mu = !1, s = o.alternate, s !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Cu(t, e, n), t = t.sibling;
	}
	var Su = null;
	function Cu(e, t, n) {
		var r = e.alternate, a = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (a & 4 && (r = e.updateQueue, r = r === null ? null : r.events, r !== null)) for (var o = 0; o < r.length; o++) {
					var s = r[o];
					s.ref.impl = s.nextImpl;
				}
				xu(t, e, n), wu(e), a & 4 && (ml(3, e, e.return), pl(3, e), ml(5, e, e.return));
				break;
			case 1:
				xu(t, e, n), wu(e), a & 512 && (Zl || r === null || vl(r, r.return)), a & 64 && Xl && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
				break;
			case 26:
				if (o = Su, xu(t, e, n), wu(e), a & 512 && (Zl || r === null || vl(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (Xl) e.stateNode = fp(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									a: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										b: switch (t) {
											case "title":
												r = a.getElementsByTagName("title")[0], (!r || r[Tt] || r[yt] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), np(r, t, n), r[yt] = e, jt(r), t = r;
												break a;
											case "link":
												if (o = Gm("link", "href", a).get(t + (n.href || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														o.splice(s, 1);
														break b;
													}
												}
												r = a.createElement(t), np(r, t, n), a.head.appendChild(r);
												break;
											case "meta":
												if (o = Gm("meta", "content", a).get(t + (n.content || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														o.splice(s, 1);
														break b;
													}
												}
												r = a.createElement(t), np(r, t, n), a.head.appendChild(r);
												break;
											default: throw Error(i(468, t));
										}
										r[yt] = e, jt(r), t = r;
									}
									e.stateNode = t;
								}
							} else Xl || Km(o, e.type, e.stateNode);
						} else e.stateNode = Bm(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && Tl(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode, t === null || Zl || t.parentNode.removeChild(t)) : a.count--, n === null ? Xl || Km(o, e.type, e.stateNode) : Bm(o, n, e.memoizedProps));
				}
				break;
			case 27:
				xu(t, e, n), wu(e), a & 512 && (Zl || r === null || vl(r, r.return)), r !== null && a & 4 && Tl(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = Ql, Ql = !1, xu(t, e, n), Ql = o, wu(e), a & 512 && (Zl || r === null || vl(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						rn(t, ""), Bt = !0;
					} catch (t) {
						ff(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, Tl(e, t, r === null ? t : r.memoizedProps)), a & 1024 && ($l = !0);
				break;
			case 6:
				if (xu(t, e, n), wu(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, Bt = !0;
					} catch (t) {
						ff(e, e.return, t);
					}
				}
				break;
			case 3:
				if (Bt = !1, Wm = null, o = Su, Su = bm(t.containerInfo), xu(t, e, n), Su = o, wu(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					Hh(t.containerInfo);
				} catch (t) {
					ff(e, e.return, t);
				}
				$l && ($l = !1, Tu(e)), Bt = !1;
				break;
			case 4:
				a = Ql, Ql = Xl, r = Vt(), o = Su, Su = bm(e.stateNode.containerInfo), xu(t, e, n), wu(e), Su = o, Bt && ru && (iu = !0), Bt = r, Ql = a;
				break;
			case 12:
				xu(t, e, n), wu(e);
				break;
			case 31:
				xu(t, e, n), wu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, bu(e, t)));
				break;
			case 13:
				xu(t, e, n), wu(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (fd = Le()), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, bu(e, t)));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = Xl, l = Zl, u = Ql;
				Xl = c || o, Ql = u || o, Zl = l || s, xu(t, e, n), Zl = l, Ql = u, Xl = c, wu(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || Xl || Zl || (t = s || Zl, n = Xl, r = Zl, Xl = o || Xl, Zl = t, ku(e, 2), Xl = n, Zl = r), !o && Ql || lu(e, o)), a & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, bu(e, n))));
				break;
			case 19:
				xu(t, e, n), wu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, bu(e, t)));
				break;
			case 30:
				a & 512 && (Zl || r === null || vl(r, r.return)), a = Vt(), o = ru, s = (n & 335544064) === n, c = e.memoizedProps, ru = s && si(c.default, c.update) !== "none", xu(t, e, n), wu(e), s && r !== null && Bt && (e.flags |= 4), ru = o, Bt = a;
				break;
			case 21: break;
			case 7: a & 512 && (Zl || r === null || vl(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: xu(t, e, n), wu(e);
		}
	}
	function wu(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (El(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (Cl(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (Sl(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						kl(e, Dl(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (rn(l, ""), n.flags &= -33), kl(e, Dl(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						Ol(e, Dl(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				ff(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Tu(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			Tu(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, gh = !0, t.reset(), gh = !1), e = e.sibling;
		}
	}
	function Eu(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) Du(t, e), t = t.sibling;
		else Yl(t, !1);
	}
	function Du(e, t) {
		var n = e.alternate;
		if (n === null) Vl(e, !1);
		else switch (e.tag) {
			case 3:
				if (au = nu = !1, Fl(), Eu(t, e), !nu && !iu) {
					if (e = Pl, e !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						Ep(n, e[r + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + i + ")"
						});
					}
					e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					})), au = !0;
				}
				Pl = null;
				break;
			case 5:
				Eu(t, e);
				break;
			case 4:
				r = nu, nu = !1, Eu(t, e), nu && (iu = !0), nu = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? Eu(t, e) : Vl(e, !1));
				break;
			case 30:
				r = nu, i = Fl(), nu = !1, Eu(t, e), nu && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = ai(a, o), o = ai(n.memoizedProps, o);
				var s = si(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, Il = 0, t = Jl(e, n, t, o, s, a, !0), Il !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (jd(e, e.memoizedProps.onUpdate), Pl = i) : i !== null && (i.push.apply(i, Pl), Pl = i), nu = e.flags & 32 ? !0 : r;
				break;
			default: Eu(t, e);
		}
	}
	function Ou(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) cu(e, t.alternate, t), t = t.sibling;
	}
	function ku(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					ml(4, n, n.return), ku(n, r);
					break;
				case 1:
					vl(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && gl(n, n.return, i), ku(n, r);
					break;
				case 27: r & 2 && gm(n.stateNode, n.type, n.memoizedProps);
				case 5:
					vl(n, n.return), n.tag !== 5 && n.tag !== 27 || xl(n), ku(n, r);
					break;
				case 6:
					xl(n);
					break;
				case 26:
					vl(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || Zl || i.parentNode.removeChild(i), ku(n, r);
					break;
				case 22:
					n.memoizedState === null && ku(n, r);
					break;
				case 30:
					vl(n, n.return), ku(n, r);
					break;
				case 7: vl(n, n.return);
				default: ku(n, r);
			}
			e = e.sibling;
		}
	}
	function Au(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Au(i, a, n), pl(4, a);
					break;
				case 1:
					if (Au(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						ff(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) fo(l[i], c);
						} catch (e) {
							ff(r, r.return, e);
						}
					}
					s && o & 64 && hl(a), _l(a, a.return);
					break;
				case 27: n & 2 && Al(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || bl(a), Au(i, a, n), s && r === null && o & 4 && wl(a), _l(a, a.return);
					break;
				case 6:
					bl(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || Xl || Km(bm(c.ownerDocument), a.type, c), Au(i, a, n), s && r === null && o & 4 && wl(a), _l(a, a.return);
					break;
				case 12:
					Au(i, a, n);
					break;
				case 31:
					Au(i, a, n), s && o & 4 && _u(i, a);
					break;
				case 13:
					Au(i, a, n), s && o & 4 && vu(i, a);
					break;
				case 22:
					a.memoizedState === null && Au(i, a, n), _l(a, a.return);
					break;
				case 30:
					Au(i, a, n), _l(a, a.return);
					break;
				case 7: _l(a, a.return);
				default: Au(i, a, n);
			}
			t = t.sibling;
		}
	}
	function ju(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && xa(n));
	}
	function Mu(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && xa(e));
	}
	function Nu(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) Pu(e, t, n, r), t = t.sibling;
		else i && ql(t);
	}
	function Pu(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && Kl(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Nu(e, t, n, r), a & 2048 && pl(9, t);
				break;
			case 1:
				Nu(e, t, n, r);
				break;
			case 3:
				Nu(e, t, n, r), i && au && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== a && (t.refCount++, a != null && xa(a)));
				break;
			case 12:
				if (a & 2048) {
					Nu(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						ff(t, t.return, e);
					}
				} else Nu(e, t, n, r);
				break;
			case 31:
				Nu(e, t, n, r);
				break;
			case 13:
				Nu(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && Kl(t), o._visibility & 2 ? Nu(e, t, n, r) : (o._visibility |= 2, Fu(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && Kl(s), o._visibility & 2 ? Nu(e, t, n, r) : Iu(e, t)), a & 2048 && ju(s, t);
				break;
			case 24:
				Nu(e, t, n, r), a & 2048 && Mu(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate, a !== null && (zl(a.child, !0), zl(t.child, !0))), Nu(e, t, n, r);
				break;
			default: Nu(e, t, n, r);
		}
	}
	function Fu(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Fu(a, o, s, c, i), pl(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Fu(a, o, s, c, i)) : u._visibility & 2 ? Fu(a, o, s, c, i) : Iu(a, o), i && l & 2048 && ju(o.alternate, o);
					break;
				case 24:
					Fu(a, o, s, c, i), i && l & 2048 && Mu(o.alternate, o);
					break;
				default: Fu(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Iu(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Iu(n, r), i & 2048 && ju(r.alternate, r);
					break;
				case 24:
					Iu(n, r), i & 2048 && Mu(r.alternate, r);
					break;
				default: Iu(n, r);
			}
			t = t.sibling;
		}
	}
	var Lu = 8192;
	function Ru(e, t, n) {
		if (e.subtreeFlags & Lu) for (e = e.child; e !== null;) zu(e, t, n), e = e.sibling;
	}
	function zu(e, t, n) {
		switch (e.tag) {
			case 26:
				Ru(e, t, n), e.flags & Lu && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && Zm(n, e)) : Qm(n, Su, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				Ru(e, t, n), e.flags & Lu && (e = e.stateNode, (t & 335544128) === t && Zm(n, e));
				break;
			case 3:
			case 4:
				var r = Su;
				Su = bm(e.stateNode.containerInfo), Ru(e, t, n), Su = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Lu, Lu = 16777216, Ru(e, t, n), Lu = r) : Ru(e, t, n));
				break;
			case 30:
				if ((e.flags & Lu) !== 0 && (r = e.memoizedProps.name, r != null && r !== "auto")) {
					var i = e.stateNode;
					i.paired = null, Ml === null && (Ml = /* @__PURE__ */ new Map()), Ml.set(r, i);
				}
				Ru(e, t, n);
				break;
			default: Ru(e, t, n);
		}
	}
	function Bu(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Vu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				tu = r, Wu(r, e);
			}
			Bu(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Hu(e), e = e.sibling;
	}
	function Hu(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Vu(e), e.flags & 2048 && ml(9, e, e.return);
				break;
			case 3:
				Vu(e);
				break;
			case 12:
				Vu(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Uu(e)) : Vu(e);
				break;
			default: Vu(e);
		}
	}
	function Uu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				tu = r, Wu(r, e);
			}
			Bu(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					ml(8, t, t.return), Uu(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Uu(t));
					break;
				default: Uu(t);
			}
			e = e.sibling;
		}
	}
	function Wu(e, t) {
		for (; tu !== null;) {
			var n = tu;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					ml(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: xa(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, tu = r;
			else a: for (n = e; tu !== null;) {
				r = tu;
				var i = r.sibling, a = r.return;
				if (fu(r), r === n) {
					tu = null;
					break a;
				}
				if (i !== null) {
					i.return = a, tu = i;
					break a;
				}
				tu = a;
			}
		}
	}
	var Gu = {
		getCacheForType: function(e) {
			var t = pa(ya), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return pa(ya).controller.signal;
		}
	}, Ku = typeof WeakMap == "function" ? WeakMap : Map, qu = 0, Ju = null, Yu = null, Xu = 0, Zu = 0, Qu = null, $u = !1, ed = !1, td = !1, nd = 0, rd = 0, id = 0, ad = 0, od = 0, sd = 0, cd = 0, ld = null, ud = null, dd = !1, fd = 0, pd = 0, md = Infinity, hd = null, gd = null, _d = 0, vd = null, yd = null, bd = 0, xd = 0, Sd = null, Cd = null, wd = null, Td = null, Ed = null, Dd = 0, Od = null;
	function kd() {
		return qu & 2 && Xu !== 0 ? Xu & -Xu : z.T === null ? gt() : Mf();
	}
	function Ad() {
		if (sd === 0) {
			if (!(Xu & 536870912) || Ki) {
				var e = et;
				et <<= 1, !(et & 3932160) && (et = 262144), sd = e;
			} else sd = 536870912;
		}
		return e = yo.current, e !== null && (e.flags |= 32), sd;
	}
	function jd(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = Pp(ai(e.memoizedProps, n))), Td === null && (Td = []), Td.push(t.bind(null, r));
		}
	}
	function Md(e, t, n) {
		(e === Ju && (Zu === 2 || Zu === 9) || e.cancelPendingCommit !== null) && (zd(e, 0), Id(e, Xu, sd, !1)), lt(e, n), qu & 2 && e === Ju || (e === Ju && (!(qu & 2) && (ad |= n), rd === 4 && Id(e, Xu, sd, !1)), wf(e));
	}
	function Nd(e, t, n) {
		if (qu & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || it(e, t), a = r ? qd(e, t) : Gd(e, t, !0), o = r;
		do {
			if (a === 0) {
				ed && !r && Id(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !Fd(n)) a = Gd(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						a: {
							var c = e;
							a = ld;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (zd(c, s).flags |= 256), s = Gd(c, s, !1), s !== 2 && s !== 6) {
								if (td && !l) {
									c.errorRecoveryDisabledLanes |= o, ad |= o, a = 4;
									break a;
								}
								o = ud, ud = a, o !== null && (ud === null ? ud = o : ud.push.apply(ud, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					zd(e, 0), Id(e, t, 0, !0);
					break;
				}
				a: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							Id(r, t, sd, !$u);
							break a;
						case 2:
							ud = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = fd + 300 - Le(), 10 < a)) {
						if (Id(r, t, sd, !$u), rt(r, 0, !0) !== 0) break a;
						bd = t, r.timeoutHandle = gp(Pd.bind(null, r, n, ud, hd, dd, t, sd, ad, cd, $u, o, "Throttled", -0, 0), a);
						break a;
					}
					Pd(r, n, ud, hd, dd, t, sd, ad, cd, $u, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		wf(e);
	}
	function Pd(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: K
		}, Ml = null, zu(t, a, d), h && (m = d, h = e.containerInfo, h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition, h != null && (m.count++, m.waitingForViewTransition = !0, m = nh.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? fd - Le() : (a & 4194048) === a ? pd - Le() : 0, m = eh(d, m), m !== null) ? (bd = a, e.cancelPendingCommit = m(ef.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), Id(e, a, o, !l)) : ef(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function Fd(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Y(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function Id(e, t, n, r) {
		t = at(e, t), t &= ~od, t &= ~ad, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - Ye(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && dt(e, n, t);
	}
	function Ld() {
		return qu & 6 ? !0 : (Tf(0, !1), !1);
	}
	function Rd() {
		if (Yu !== null) {
			if (Zu === 0) var e = Yu.return;
			else e = Yu, aa = ia = null, Yo(e), qa = null, Ja = 0, e = Yu;
			for (; e !== null;) fl(e.alternate, e), e = e.return;
			Yu = null;
		}
	}
	function zd(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, _p(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), bd = 0, Rd(), Ju = e, Yu = n = xi(e.current, null), Xu = t, Zu = 0, Qu = null, $u = !1, ed = it(e, t), td = !1, cd = sd = od = ad = id = rd = 0, ud = ld = null, dd = !1, nd = at(e, t), Q(), n;
	}
	function Bd(e, t) {
		jo = null, z.H = ac, t === La || t === za ? (t = Ga(), Zu = 3) : t === Ra ? (t = Ga(), Zu = 4) : Zu = t === Cc ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, Qu = t, Yu === null && (rd = 1, _c(e, ki(t, e.current)));
	}
	function Vd() {
		var e = yo.current;
		return e === null ? !0 : (Xu & 4194048) === Xu ? bo === null : (Xu & 62914560) === Xu || Xu & 536870912 ? e === bo : !1;
	}
	function Hd() {
		var e = z.H;
		return z.H = ac, e === null ? ac : e;
	}
	function Ud() {
		var e = z.A;
		return z.A = Gu, e;
	}
	function Wd() {
		rd = 4, $u || (Xu & 4194048) !== Xu && yo.current !== null || (ed = !0), !(id & 134217727) && !(ad & 134217727) || Ju === null || Id(Ju, Xu, sd, !1);
	}
	function Gd(e, t, n) {
		var r = qu;
		qu |= 2;
		var i = Hd(), a = Ud();
		(Ju !== e || Xu !== t) && (hd = null, zd(e, t)), t = !1;
		var o = rd;
		a: do
			try {
				if (Zu !== 0 && Yu !== null) {
					var s = Yu, c = Qu;
					switch (Zu) {
						case 8:
							Rd(), o = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							yo.current === null && (t = !0);
							var l = Zu;
							if (Zu = 0, Qu = null, Zd(e, s, c, l), n && ed) {
								o = 0;
								break a;
							}
							break;
						default: l = Zu, Zu = 0, Qu = null, Zd(e, s, c, l);
					}
				}
				Kd(), o = rd;
				break;
			} catch (t) {
				Bd(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, aa = ia = null, qu = r, z.H = i, z.A = a, Yu === null && (Ju = null, Xu = 0, Q()), o;
	}
	function Kd() {
		for (; Yu !== null;) Yd(Yu);
	}
	function qd(e, t) {
		var n = qu;
		qu |= 2;
		var r = Hd(), a = Ud();
		Ju !== e || Xu !== t ? (hd = null, md = Le() + 500, zd(e, t)) : ed = it(e, t);
		a: do
			try {
				if (Zu !== 0 && Yu !== null) {
					t = Yu;
					var o = Qu;
					b: switch (Zu) {
						case 1:
							Zu = 0, Qu = null, Zd(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (Va(o)) {
								Zu = 0, Qu = null, Xd(t);
								break;
							}
							t = function() {
								Zu !== 2 && Zu !== 9 || Ju !== e || (Zu = 7), wf(e);
							}, o.then(t, t);
							break a;
						case 3:
							Zu = 7;
							break a;
						case 4:
							Zu = 5;
							break a;
						case 7:
							Va(o) ? (Zu = 0, Qu = null, Xd(t)) : (Zu = 0, Qu = null, Zd(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (Yu.tag) {
								case 26: s = Yu.memoizedState;
								case 5:
								case 27:
									var c = Yu;
									if (s ? Ym(s) : c.stateNode.complete) {
										Zu = 0, Qu = null;
										var l = c.sibling;
										if (l !== null) Yu = l;
										else {
											var u = c.return;
											u === null ? Yu = null : (Yu = u, Qd(u));
										}
										break b;
									}
							}
							Zu = 0, Qu = null, Zd(e, t, o, 5);
							break;
						case 6:
							Zu = 0, Qu = null, Zd(e, t, o, 6);
							break;
						case 8:
							Rd(), rd = 6;
							break a;
						default: throw Error(i(462));
					}
				}
				Jd();
				break;
			} catch (t) {
				Bd(e, t);
			}
		while (1);
		return aa = ia = null, z.H = r, z.A = a, qu = n, Yu === null ? (Ju = null, Xu = 0, Q(), rd) : 0;
	}
	function Jd() {
		for (; Yu !== null && !Fe();) Yd(Yu);
	}
	function Yd(e) {
		var t = rl(e.alternate, e, nd);
		e.memoizedProps = e.pendingProps, t === null ? Qd(e) : Yu = t;
	}
	function Xd(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = Lc(n, t, t.pendingProps, t.type, void 0, Xu);
				break;
			case 11:
				t = Lc(n, t, t.pendingProps, t.type.render, t.ref, Xu);
				break;
			case 5:
				Yo(t);
				var r = t;
				r === Wi && (Ki ? (Qi(r), r.tag === 5 && r.stateNode != null && (Gi = r.stateNode)) : (Qi(r), Ki = !0));
			default: fl(n, t), t = Yu = Si(t, nd), t = rl(n, t, nd);
		}
		e.memoizedProps = e.pendingProps, t === null ? Qd(e) : Yu = t;
	}
	function Zd(e, t, n, r) {
		aa = ia = null, Yo(t), qa = null, Ja = 0;
		var i = t.return;
		try {
			if (Sc(e, i, t, n, Xu)) {
				rd = 1, _c(e, ki(n, e.current)), Yu = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw Yu = i, t;
			rd = 1, _c(e, ki(n, e.current)), Yu = null;
			return;
		}
		t.flags & 32768 ? (Ki || r === 1 ? e = !0 : ed || Xu & 536870912 ? e = !1 : ($u = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = yo.current, r !== null && r.tag === 13 && (r.flags |= 16384))), $d(t, e)) : Qd(t);
	}
	function Qd(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				$d(t, $u);
				return;
			}
			e = t.return;
			var n = ul(t.alternate, t, nd);
			if (n !== null) {
				Yu = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				Yu = t;
				return;
			}
			Yu = t = e;
		} while (t !== null);
		rd === 0 && (rd = 5);
	}
	function $d(e, t) {
		do {
			var n = dl(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, Yu = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				Yu = e;
				return;
			}
			Yu = e = n;
		} while (e !== null);
		rd = 6, Yu = null;
	}
	function ef(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			lf();
		while (_d !== 0);
		if (qu & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === Ju && (Yu = Ju = null, Xu = 0), yd = t, vd = e, bd = n, Sd = a, Cd = r, tf(e, t, n, s, c, l, f);
		}
	}
	function tf(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (xd = s, s |= di, ut(e, n, s, r, i, a), Td = null, (n & 335544064) === n ? (Ed = wa(e), r = 10262) : (Ed = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, vf(Ve, function() {
			return uf(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), jl = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = z.T, z.T = null, i = fe.p, fe.p = 2, a = qu, qu |= 4;
			try {
				ou(e, t, n);
			} finally {
				qu = a, fe.p = i, z.T = r;
			}
		}
		_d = 1, jl ? wd = Mp(o, e.containerInfo, Ed, af, of, rf, sf, uf, nf, null, null) : (af(), of(), sf());
	}
	function nf(e) {
		if (_d !== 0) {
			var t = vd.onRecoverableError;
			t(e, { componentStack: null });
		}
	}
	function rf() {
		_d === 3 && (_d = 0, Du(yd, vd), _d = 4);
	}
	function af() {
		if (_d === 1) {
			_d = 0;
			var e = vd, t = yd, n = bd, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = z.T, z.T = null;
				var i = fe.p;
				fe.p = 2;
				var a = qu;
				qu |= 4;
				try {
					ru = iu = !1, Cu(t, e, n), n = cp;
					var o = Ir(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && Fr(s.ownerDocument.documentElement, s)) {
						if (c !== null && Lr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = Pr(s, h), v = Pr(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					gh = !!sp, cp = sp = null;
				} finally {
					qu = a, fe.p = i, z.T = r;
				}
			}
			e.current = t, _d = 2;
		}
	}
	function of() {
		if (_d === 2) {
			_d = 0;
			var e = vd, t = yd, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = z.T, z.T = null;
				var r = fe.p;
				fe.p = 2;
				var i = qu;
				qu |= 4;
				try {
					cu(e, t.alternate, t);
				} finally {
					qu = i, fe.p = r, z.T = n;
				}
			}
			_d = 3;
		}
	}
	function sf() {
		if (_d === 4 || _d === 3) {
			_d = 0;
			var e = wd;
			wd = null, Ie();
			var t = vd, n = yd, r = bd, i = Cd, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? _d = 5 : (_d = 0, yd = vd = null, cf(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (gd = null), ht(r), n = n.stateNode, qe && typeof qe.onCommitFiberRoot == "function") try {
				qe.onCommitFiberRoot(Ke, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = z.T, a = fe.p, fe.p = 2, z.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					z.T = n, fe.p = a;
				}
			}
			if (i = Td, o = Ed, Ed = null, i !== null && (Td = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && e.finished.finally(n);
			bd & 3 && lf(), wf(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === Od ? Dd++ : (Dd = 0, Od = t) : (Dd = 0, Od = null), Tf(0, !1);
		}
	}
	function cf(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, xa(t)));
	}
	function lf() {
		return wd !== null && (wd.skipTransition(), wd = null), af(), of(), sf(), uf();
	}
	function uf() {
		if (_d !== 5) return !1;
		var e = vd, t = xd;
		xd = 0;
		var n = ht(bd), r = z.T, a = fe.p;
		try {
			fe.p = 32 > n ? 32 : n, z.T = null, n = Sd, Sd = null;
			var o = vd, s = bd;
			if (_d = 0, yd = vd = null, bd = 0, qu & 6) throw Error(i(331));
			var c = qu;
			if (qu |= 4, Hu(o.current), Pu(o, o.current, s, n), qu = c, Tf(0, !1), qe && typeof qe.onPostCommitFiberRoot == "function") try {
				qe.onPostCommitFiberRoot(Ke, o);
			} catch {}
			return !0;
		} finally {
			fe.p = a, z.T = r, cf(e, t);
		}
	}
	function df(e, t, n) {
		t = ki(n, t), t = yc(e.stateNode, t, 2), e = ao(e, t, 2), e !== null && (lt(e, 2), wf(e));
	}
	function ff(e, t, n) {
		if (e.tag === 3) df(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				df(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (gd === null || !gd.has(r))) {
					e = ki(n, e), n = bc(2), r = ao(t, n, 2), r !== null && (xc(n, r, t, e), lt(r, 2), wf(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function pf(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Ku();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (td = !0, i.add(n), e = mf.bind(null, e, t, n), t.then(e, e));
	}
	function mf(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Ju === e && (Xu & n) === n && (rd === 4 || rd === 3 && (Xu & 62914560) === Xu && 300 > Le() - fd ? qu & 2 ? od |= n : zd(e, 0) : od |= n, cd === Xu && (cd = 0)), wf(e);
	}
	function hf(e, t) {
		t === 0 && (t = st()), e = mi(e, t), e !== null && (lt(e, t), wf(e));
	}
	function gf(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), hf(e, n);
	}
	function _f(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), hf(e, n);
	}
	function vf(e, t) {
		return Ne(e, t);
	}
	var yf = null, bf = null, xf = !1, Sf = !1, $ = !1, Cf = 0;
	function wf(e) {
		e !== bf && e.next === null && (bf === null ? yf = bf = e : bf = bf.next = e), Sf = !0, xf || (xf = !0, jf());
	}
	function Tf(e, t) {
		if (!$ && Sf) {
			$ = !0;
			do
				for (var n = !1, r = yf; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - Ye(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, Af(r, a));
						} else a = Xu, a = rt(r, r === Ju ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || it(r, a) || (n = !0, Af(r, a));
					}
					r = r.next;
				}
			while (n);
			$ = !1;
		}
	}
	function Ef() {
		Df();
	}
	function Df() {
		Sf = xf = !1;
		var e = 0;
		Cf !== 0 && hp() && (e = Cf);
		for (var t = Le(), n = null, r = yf; r !== null;) {
			var i = r.next, a = Of(r, t);
			a === 0 ? (r.next = null, n === null ? yf = i : n.next = i, i === null && (bf = n)) : (n = r, (e !== 0 || a & 3) && (Sf = !0)), r = i;
		}
		_d !== 0 && _d !== 5 || Tf(e, !1), Cf !== 0 && (Cf = 0);
	}
	function Of(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - Ye(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = ot(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = Ju, n = Xu, n = rt(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (Zu === 2 || Zu === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Pe(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || it(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && Pe(r), ht(n)) {
				case 2:
				case 8:
					n = Be;
					break;
				case 32:
					n = Ve;
					break;
				case 268435456:
					n = Ue;
					break;
				default: n = Ve;
			}
			return r = kf.bind(null, e), n = Ne(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && Pe(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function kf(e, t) {
		if (_d !== 0 && _d !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (lf() && e.callbackNode !== n) return null;
		var r = Xu;
		return r = rt(e, e === Ju ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (Nd(e, r, t), Of(e, Le()), e.callbackNode != null && e.callbackNode === n ? kf.bind(null, e) : null);
	}
	function Af(e, t) {
		if (lf()) return null;
		Nd(e, t, !0);
	}
	function jf() {
		bp(function() {
			qu & 6 ? Ne(ze, Ef) : Df();
		});
	}
	function Mf() {
		if (Cf === 0) {
			var e = Da;
			e === 0 && (e = $e, $e <<= 1, !($e & 261888) && ($e = 256)), Cf = e;
		}
		return Cf;
	}
	function Nf(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : dn(e);
	}
	function Pf(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = Nf((i[bt] || null).action), o = r.submitter;
			o && (t = (t = o[bt] || null) ? Nf(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new jn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (Cf !== 0) {
								var e = new FormData(i, o);
								Gs(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), Gs(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var Ff = 0; Ff < ni.length; Ff++) {
		var If = ni[Ff];
		ri(If.toLowerCase(), "on" + (If[0].toUpperCase() + If.slice(1)));
	}
	ri(Jr, "onAnimationEnd"), ri(Yr, "onAnimationIteration"), ri(Xr, "onAnimationStart"), ri("dblclick", "onDoubleClick"), ri("focusin", "onFocus"), ri("focusout", "onBlur"), ri(Zr, "onTransitionRun"), ri(Qr, "onTransitionStart"), ri($r, "onTransitionCancel"), ri(ei, "onTransitionEnd"), It("onMouseEnter", ["mouseout", "mouseover"]), It("onMouseLeave", ["mouseout", "mouseover"]), It("onPointerEnter", ["pointerout", "pointerover"]), It("onPointerLeave", ["pointerout", "pointerover"]), Ft("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Ft("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Ft("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), Ft("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Ft("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Ft("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var Lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Rf = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Lf));
	function zf(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			a: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						ci(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						ci(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Bf(e, t) {
		var n = t[xt];
		n === void 0 && (n = t[xt] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Wf(t, e, 2, !1), n.add(r));
	}
	function Vf(e, t, n) {
		var r = 0;
		t && (r |= 4), Wf(n, e, r, t);
	}
	var Hf = "_reactListening" + Math.random().toString(36).slice(2);
	function Uf(e) {
		if (!e[Hf]) {
			e[Hf] = !0, Nt.forEach(function(t) {
				t !== "selectionchange" && (Rf.has(t) || Vf(t, !1, e), Vf(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Hf] || (t[Hf] = !0, Vf("selectionchange", !1, t));
		}
	}
	function Wf(e, t, n, r) {
		switch (Ch(t)) {
			case 2:
				var i = _h;
				break;
			case 8:
				i = vh;
				break;
			default: i = yh;
		}
		n = i.bind(null, t, n, e), i = void 0, !bn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Gf(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) a: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if (s = Ot(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue a;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		vn(function() {
			var r = a, i = pn(n), s = [];
			a: {
				var c = ti.get(e);
				if (c !== void 0) {
					var l = jn, u = e;
					switch (e) {
						case "keypress": if (En(n) === 0) break a;
						case "keydown":
						case "keyup":
							l = Jn;
							break;
						case "focusin":
							u = "focus", l = zn;
							break;
						case "focusout":
							u = "blur", l = zn;
							break;
						case "beforeblur":
						case "afterblur":
							l = zn;
							break;
						case "click": if (n.button === 2) break a;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = Rn;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = J;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = Zn;
							break;
						case Jr:
						case Yr:
						case Xr:
							l = Bn;
							break;
						case ei:
							l = Qn;
							break;
						case "scroll":
						case "scrollend":
							l = Nn;
							break;
						case "wheel":
							l = $n;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = Vn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = Yn;
							break;
						case "submit":
							l = Xn;
							break;
						case "toggle":
						case "beforetoggle": l = er;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = yn(m, p), g != null && d.push(Kf(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				a: {
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== fn && (u = n.relatedTarget || n.fromElement) && (Ot(u) || u[H])) break a;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, l = l ? Ot(l) : null, l !== null && (f = o(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = Rn, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = Yn, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : U(c), h = l == null ? u : U(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, Ot(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? E(c, l, Jf) : null, c !== null && Yf(s, u, c, d, !1), l !== null && f !== null && Yf(s, f, l, d, !0)));
				}
				a: {
					if (c = r ? U(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var _ = br;
					else if (mr(c)) {
						if (xr) _ = Ar;
						else {
							_ = Or;
							var v = Dr;
						}
					} else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && cn(r.elementType) && (_ = br) : _ = kr;
					if (_ &&= _(e, r)) {
						hr(s, _, n, i);
						break a;
					}
					v && v(e, c, r);
				}
				switch (v = r ? U(r) : window, e) {
					case "focusin":
						(mr(v) || v.contentEditable === "true") && (zr = v, Br = r, Vr = null);
						break;
					case "focusout":
						Vr = Br = zr = null;
						break;
					case "mousedown":
						Hr = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Hr = !1, Ur(s, n, i);
						break;
					case "selectionchange": if (Rr) break;
					case "keydown":
					case "keyup": Ur(s, n, i);
				}
				var y;
				if (nr) b: {
					switch (e) {
						case "compositionstart":
							var b = "onCompositionStart";
							break b;
						case "compositionend":
							b = "onCompositionEnd";
							break b;
						case "compositionupdate":
							b = "onCompositionUpdate";
							break b;
					}
					b = void 0;
				}
				else ur ? cr(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (ar && n.locale !== "ko" && (ur || b !== "onCompositionStart" ? b === "onCompositionEnd" && ur && (y = Tn()) : (Sn = i, Cn = "value" in Sn ? Sn.value : Sn.textContent, ur = !0)), v = qf(r, b), 0 < v.length && (b = new Hn(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), y ? b.data = y : (y = lr(n), y !== null && (b.data = y)))), (y = ir ? dr(e, n) : fr(e, n)) && (b = qf(r, "onBeforeInput"), 0 < b.length && (v = new Hn("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), Pf(s, e, r, n, i);
			}
			zf(s, t);
		});
	}
	function Kf(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function qf(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = yn(e, n), i != null && r.unshift(Kf(e, i, a)), i = yn(e, t), i != null && r.push(Kf(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Jf(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Yf(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = yn(n, a), l != null && o.unshift(Kf(n, l, c))) : i || (l = yn(n, a), l != null && o.push(Kf(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var Xf = /\r\n?/g, Zf = /\u0000|\uFFFD/g;
	function Qf(e) {
		return (typeof e == "string" ? e : "" + e).replace(Xf, "\n").replace(Zf, "");
	}
	function $f(e, t) {
		return t = Qf(t), Qf(e) === t;
	}
	function ep(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || rn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && rn(e, "" + r);
				else return;
				break;
			case "className":
				Ht(e, "class", r);
				break;
			case "tabIndex":
				Ht(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				Ht(e, n, r);
				break;
			case "style":
				sn(e, r, o);
				return;
			case "data": if (t !== "object") {
				Ht(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = dn(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && ep(e, t, "name", a.name, a, null), ep(e, t, "formEncType", a.formEncType, a, null), ep(e, t, "formMethod", a.formMethod, a, null), ep(e, t, "formTarget", a.formTarget, a, null)) : (ep(e, t, "encType", a.encType, a, null), ep(e, t, "method", a.method, a, null), ep(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = dn(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = K);
				return;
			case "onScroll":
				r != null && Bf("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Bf("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref": break;
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = dn(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				Bf("beforetoggle", e), Bf("toggle", e), G(e, "popover", r);
				break;
			case "xlinkActuate":
				Ut(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Ut(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Ut(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Ut(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Ut(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Ut(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Ut(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Ut(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Ut(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				G(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = ln.get(n) || n, G(e, n, r);
			else return;
		}
		Bt = !0;
	}
	function tp(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				sn(e, r, o);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") rn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") rn(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && Bf("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Bf("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = K);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": return;
			case "innerText":
			case "textContent": return;
			default:
				if (!Pt.hasOwnProperty(n)) a: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[bt] || null, t = t == null ? null : t[n], typeof t == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break a;
					}
					Bt = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : G(e, n, r);
				}
				return;
		}
		Bt = !0;
	}
	function np(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				Bf("error", e), Bf("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: ep(e, t, o, s, n, null);
					}
				}
				a && ep(e, t, "srcSet", n.srcSet, n, null), r && ep(e, t, "src", n.src, n, null);
				return;
			case "input":
				Bf("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: ep(e, t, r, d, n, null);
					}
				}
				Qt(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in Bf("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: ep(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && en(e, !!r, n, !0) : en(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in Bf("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: ep(e, t, s, c, n, null);
				}
				nn(e, r, a, o);
				return;
			case "option":
				for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
					case "selected":
						e.selected = r && typeof r != "function" && typeof r != "symbol";
						break;
					default: ep(e, t, l, r, n, null);
				}
				return;
			case "dialog":
				Bf("beforetoggle", e), Bf("toggle", e), Bf("cancel", e), Bf("close", e);
				break;
			case "iframe":
			case "object":
				Bf("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < Lf.length; r++) Bf(Lf[r], e);
				break;
			case "image":
				Bf("error", e), Bf("load", e);
				break;
			case "details":
				Bf("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": Bf("error", e), Bf("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: ep(e, t, u, r, n, null);
				}
				return;
			default: if (cn(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && tp(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && ep(e, t, c, r, n, null));
	}
	var rp = {};
	function ip(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked": break;
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || ep(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (Bt = !0), o = m;
							break;
						case "name":
							m !== f && (Bt = !0), a = m;
							break;
						case "checked":
							m !== f && (Bt = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (Bt = !0), d = m;
							break;
						case "value":
							m !== f && (Bt = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (Bt = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && ep(e, t, p, m, r, f);
					}
				}
				Zt(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || ep(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (Bt = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (Bt = !0), c = o;
						break;
					case "multiple": o !== l && (Bt = !0), s = o;
					default: o !== l && ep(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? en(e, !!n, n ? [] : "", !1) : en(e, !!n, t, !0)) : en(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value": break;
					case "children": break;
					default: ep(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (Bt = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (Bt = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && ep(e, t, s, a, r, o);
				}
				tn(e, p, m);
				return;
			case "option":
				for (var h in n) if (p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)) switch (h) {
					case "selected":
						e.selected = !1;
						break;
					default: ep(e, t, h, null, r, p);
				}
				for (l in r) if (p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null)) switch (l) {
					case "selected":
						p !== m && (Bt = !0), e.selected = p && typeof p != "function" && typeof p != "symbol";
						break;
					default: ep(e, t, l, p, r, m);
				}
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && ep(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: ep(e, t, u, p, r, m);
				}
				return;
			default: if (cn(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && tp(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || tp(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && ep(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || ep(e, t, f, p, r, m);
	}
	function ap(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function op() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && ap(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && ap(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var sp = null, cp = null;
	function lp(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function up(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function dp(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function fp(e, t, n, r) {
		return n = lp(n).createElement(e), n[yt] = r, n[bt] = t, np(n, e, t), jt(n), n;
	}
	function pp(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var mp = null;
	function hp() {
		var e = window.event;
		return e && e.type === "popstate" ? e !== mp && (mp = e, !0) : (mp = null, !1);
	}
	var gp = typeof setTimeout == "function" ? setTimeout : void 0, _p = typeof clearTimeout == "function" ? clearTimeout : void 0, vp = typeof Promise == "function" ? Promise : void 0, yp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : gp, bp = typeof queueMicrotask == "function" ? queueMicrotask : vp === void 0 ? gp : function(e) {
		return vp.resolve(null).then(e).catch(xp);
	};
	function xp(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Sp(e) {
		return e === "head";
	}
	function Cp(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), Hh(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") _m(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, _m(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[Tt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && _m(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		Hh(t);
	}
	function wp(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if (n = r.data, n === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function Tp(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
			if (t = e.getClientRects(), t.length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function Ep(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function Dp(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function Op(e) {
		return Dp(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function kp(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return Dp(t, n, e);
	}
	function Ap(e) {
		return e.documentElement.clientHeight;
	}
	function jp(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function Mp(e, t, n, r, i, a, o, s, c) {
		var l = t.nodeType === 9 ? t : t.ownerDocument;
		try {
			var u = l.startViewTransition({
				update: function() {
					var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
					r();
					var s = [];
					if (o === "loaded" && (Ap(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
						var f = c[d];
						if (!f.complete) {
							var p = f.getBoundingClientRect();
							if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
								if (u += Xm(f), u > $m) {
									s.length = o;
									break;
								}
								f = new Promise(jp.bind(f)), s.push(f);
							}
						}
					}
					if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
						return setTimeout(e, 500);
					})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
					if (i(), n) return n.finished.then(a, a);
					a();
				},
				types: n
			});
			l.__reactViewTransition = u;
			var d = [];
			return u.ready.then(function() {
				for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
					var n = e[t], r = n.effect, i = r.pseudoElement;
					if (i != null && i.startsWith("::view-transition")) {
						d.push(n), n = r.getKeyframes();
						for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
							var u = n[c], f = u.width;
							if (i === void 0) i = f;
							else if (i !== f) {
								s = !1;
								break;
							}
							if (f = u.height, a === void 0) a = f;
							else if (a !== f) {
								s = !1;
								break;
							}
							delete u.width, delete u.height, u.transform === "none" && delete u.transform;
						}
						s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), s = getComputedStyle(r.target, r.pseudoElement), s.width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
					}
				}
				o();
			}, function(e) {
				l.__reactViewTransition === u && (l.__reactViewTransition = null);
				try {
					if (typeof e == "object" && e) switch (e.name) {
						case "InvalidStateError": (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") && (e = null);
					}
					e !== null && c(e);
				} finally {
					r(), i(), o();
				}
			}), u.finished.finally(function() {
				for (var e = 0; e < d.length; e++) d[e].cancel();
				l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
			}), u;
		} catch {
			return r(), i(), o(), null;
		}
	}
	function Np(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	Np.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : D({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, Np.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, Np.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function Pp(e) {
		return {
			name: e,
			group: new Np("group", e),
			imagePair: new Np("image-pair", e),
			old: new Np("old", e),
			new: new Np("new", e)
		};
	}
	function Fp(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	Fp.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null, r !== null && r.aborted))) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (Bp(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = Rp(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), h(this._fragmentFiber.child, !1, Ip, e, s, r);
			}
			this._eventListeners = a;
		}
	};
	function Ip(e, t, n, r) {
		return b(e).addEventListener(t, n, r), !1;
	}
	Fp.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = Bp(r, e, t, n), t !== -1)) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = Rp(i.optionsOrUseCapture), h(this._fragmentFiber.child, !1, Lp, e, n, i), r.splice(t, 1), a !== null && a();
		}
	};
	function Lp(e, t, n, r) {
		return b(e).removeEventListener(t, n, r), !1;
	}
	function Rp(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function zp(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function Bp(e, t, n, r) {
		if (e.length === 0) return -1;
		r = zp(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && zp(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	Fp.prototype.dispatchEvent = function(e) {
		var t = g(this._fragmentFiber);
		if (t === null) return !0;
		t = b(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, Rp(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, Rp(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, Fp.prototype.focus = function(e) {
		h(this._fragmentFiber.child, !0, Vp, e, void 0, void 0);
	};
	function Vp(e, t) {
		return e.tag !== 6 && (e = b(e), pm(e, t));
	}
	Fp.prototype.focusLast = function(e) {
		var t = [];
		h(this._fragmentFiber.child, !0, Hp, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !Vp(t[n], e); n--);
	};
	function Hp(e, t) {
		return t.push(e), !1;
	}
	Fp.prototype.blur = function() {
		var e = g(this._fragmentFiber);
		e !== null && (e = b(e), e = lp(e).activeElement, e !== null && h(this._fragmentFiber.child, !1, Up, e, void 0, void 0));
	};
	function Up(e, t) {
		return e.tag !== 6 && (e = b(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
	}
	Fp.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), h(this._fragmentFiber.child, !1, Wp, e, void 0, void 0);
	};
	function Wp(e, t) {
		return e.tag === 6 || (e = b(e), t.observe(e)), !1;
	}
	Fp.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), h(this._fragmentFiber.child, !1, Gp, e, void 0, void 0);
			for (var n = t = 0; n < Kp.length; n++) {
				var r = Kp[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : Kp[t++] = r;
			}
			Kp.length = t;
		}
	};
	function Gp(e, t) {
		return e.tag === 6 || (e = b(e), t.unobserve(e)), !1;
	}
	var Kp = [], qp = !1;
	function Jp(e, t, n) {
		Kp.push({
			fragmentInstance: e,
			observer: t,
			instance: n
		}), qp || (qp = !0, mm(function() {
			qp = !1;
			var e = Kp;
			Kp = [];
			for (var t = 0; t < e.length; t++) {
				var n = e[t];
				n.observer.unobserve(n.instance);
			}
		}));
	}
	Fp.prototype.getClientRects = function() {
		var e = [];
		return h(this._fragmentFiber.child, !1, Yp, e, void 0, void 0), e;
	};
	function Yp(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = b(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	Fp.prototype.getRootNode = function(e) {
		var t = g(this._fragmentFiber);
		return t === null ? this : b(t).getRootNode(e);
	}, Fp.prototype.compareDocumentPosition = function(e) {
		var t = g(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		h(this._fragmentFiber.child, !1, Hp, n, void 0, void 0);
		var r = b(t);
		if (n.length === 0) {
			if (n = r, _(this._fragmentFiber)) {
				a: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break a;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = v(t)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = b(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = b(n[0]), i = b(n[n.length - 1]);
		var a = _(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Xp(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function Xp(e, t, n, r, i) {
		var a = Ot(i);
		if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
			if (n = !!a) a: {
				for (; a !== null;) {
					if (a.tag === 7 && (a === t || a.alternate === t)) {
						n = !0;
						break a;
					}
					a = a.return;
				}
				n = !1;
			}
			return n;
		}
		if (e & Node.DOCUMENT_POSITION_CONTAINS) {
			if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
			a: {
				for (a = t, t = g(t); a !== null;) {
					if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
						a = !0;
						break a;
					}
					a = a.return;
				}
				a = !1;
			}
			return a;
		}
		return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && (t = E(n, a, T), t === null ? t = !1 : (h(t, !0, C, a, n), a = x, x = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && (t = E(r, a, T), t === null ? t = !1 : (h(t, !0, w, a, r), a = x, S = x = null, t = a !== null)), t) : !1;
	}
	function Zp(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	Fp.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(i(566));
		var t = [];
		h(this._fragmentFiber.child, !1, Hp, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = v(this._fragmentFiber);
			if (r = n ? r[1] || r[0] || g(this._fragmentFiber) : r[0] || r[1], r === null) return;
			if (r.tag === 6) {
				e = b(r), Zp(e, n);
				return;
			}
			if (r = b(r), r.nodeType !== 9) {
				if (r.nodeType === 11) {
					n = "host" in r ? r.host : null, n !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var a = t[r];
			a.tag === 6 ? (a = b(a), Zp(a, n)) : b(a).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function Qp(e, t) {
		return e = b(e), $p(e, t), !1;
	}
	function $p(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function em(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, Rp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < Kp.length; i++) {
				var a = Kp[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (Kp[r++] = a);
			}
			Kp.length = r, n.observe(e);
		}), $p(e, t));
	}
	function tm(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, Rp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? Jp(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function nm(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					nm(n), Dt(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function rm(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[Tt]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = lm(e.nextSibling), e === null) break;
		}
		return null;
	}
	function im(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = lm(e.nextSibling), e === null)) return null;
		return e;
	}
	function am(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = lm(e.nextSibling), e === null)) return null;
		return e;
	}
	function om(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function sm(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function cm(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function lm(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var um = null;
	function dm(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return lm(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function fm(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function pm(e, t) {
		function n() {
			r = !0;
		}
		if (e.ownerDocument.activeElement === e) return !0;
		var r = !1;
		try {
			e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
		} finally {
			e.ownerDocument.removeEventListener("focus", n, !0);
		}
		return r;
	}
	function mm(e) {
		yp(function() {
			yp(function(t) {
				return e(t);
			});
		});
	}
	function hm(e, t, n) {
		switch (t = lp(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(i(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(i(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function gm(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && ep(e, t, r, null, rp, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === K && (e.onclick = null), Dt(e);
	}
	function _m(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		Dt(e);
	}
	var vm = /* @__PURE__ */ new Map(), ym = /* @__PURE__ */ new Set();
	function bm(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var xm = fe.d;
	fe.d = {
		f: Sm,
		r: Cm,
		D: Em,
		C: Dm,
		L: Om,
		m: km,
		X: jm,
		S: Am,
		M: Mm
	};
	function Sm() {
		var e = xm.f(), t = Ld();
		return e || t;
	}
	function Cm(e) {
		var t = kt(e);
		t !== null && t.tag === 5 && t.type === "form" ? qs(t) : xm.r(e);
	}
	var wm = typeof document > "u" ? null : document;
	function Tm(e, t, n) {
		var r = wm;
		if (r && typeof t == "string" && t) {
			var i = Xt(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), ym.has(i) || (ym.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), np(t, "link", e), jt(t), r.head.appendChild(t)));
		}
	}
	function Em(e) {
		xm.D(e), Tm("dns-prefetch", e, null);
	}
	function Dm(e, t) {
		xm.C(e, t), Tm("preconnect", e, t);
	}
	function Om(e, t, n) {
		xm.L(e, t, n);
		var r = wm;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + Xt(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + Xt(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + Xt(n.imageSizes) + "\"]")) : i += "[href=\"" + Xt(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Pm(e);
					break;
				case "script": a = Rm(e);
			}
			if (!(vm.has(a) || (e = D({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), vm.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(Fm(a)) || t === "script" && r.querySelector(zm(a))))) {
				var o = r.createElement("link");
				np(o, "link", e), t === "style" && (o[Et] = !0, o.onload = o.onerror = function() {
					Mt(o);
				}), jt(o), r.head.appendChild(o);
			}
		}
	}
	function km(e, t) {
		xm.m(e, t);
		var n = wm;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + Xt(r) + "\"][href=\"" + Xt(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Rm(e);
			}
			if (!vm.has(a) && (e = D({
				rel: "modulepreload",
				href: e
			}, t), vm.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(zm(a))) return;
				}
				r = n.createElement("link"), np(r, "link", e), jt(r), n.head.appendChild(r);
			}
		}
	}
	function Am(e, t, n) {
		xm.S(e, t, n);
		var r = wm;
		if (r && e) {
			var i = At(r).hoistableStyles, a = Pm(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(Fm(a))) s.loading = 5;
				else {
					e = D({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = vm.get(a)) && Hm(e, n);
					var c = o = r.createElement("link");
					jt(c), np(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Vm(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function jm(e, t) {
		xm.X(e, t);
		var n = wm;
		if (n && e) {
			var r = At(n).hoistableScripts, i = Rm(e), a = r.get(i);
			a || (a = n.querySelector(zm(i)), a || (e = D({
				src: e,
				async: !0
			}, t), (t = vm.get(i)) && Um(e, t), a = n.createElement("script"), jt(a), np(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Mm(e, t) {
		xm.M(e, t);
		var n = wm;
		if (n && e) {
			var r = At(n).hoistableScripts, i = Rm(e), a = r.get(i);
			a || (a = n.querySelector(zm(i)), a || (e = D({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = vm.get(i)) && Um(e, t), a = n.createElement("script"), jt(a), np(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Nm(e, t, n, r) {
		var a = (a = xe.current) ? bm(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Pm(n.href), t = At(a).hoistableStyles, r = t.get(n), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = Pm(n.href);
					var o = At(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(Fm(e))) ? o._p || (s.instance = o, s.state.loading = 5) : (o = vm.get(e), o || (o = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, vm.set(e, o)), Lm(a, e, o, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Rm(n), t = At(a).hoistableScripts, r = t.get(n), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function Pm(e) {
		return "href=\"" + Xt(e) + "\"";
	}
	function Fm(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Im(e) {
		return D({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Lm(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[Et]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[Et] = !0, t.onload = t.onerror = Mt.bind(null, t), np(t, "link", n), jt(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function Rm(e) {
		return "[src=\"" + Xt(e) + "\"]";
	}
	function zm(e) {
		return "script[async]" + e;
	}
	function Bm(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + Xt(n.href) + "\"]");
				if (r) return t.instance = r, jt(r), r;
				var a = D({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), jt(r), np(r, "style", a), Vm(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Pm(n.href);
				var o = e.querySelector(Fm(a));
				if (o) return t.state.loading |= 4, t.instance = o, jt(o), o;
				r = Im(n), (a = vm.get(a)) && Hm(r, a), o = (e.ownerDocument || e).createElement("link"), jt(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), np(o, "link", r), t.state.loading |= 4, Vm(o, n.precedence, e), t.instance = o;
			case "script": return o = Rm(n.src), (a = e.querySelector(zm(o))) ? (t.instance = a, jt(a), a) : (r = n, (a = vm.get(o)) && (r = D({}, n), Um(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), jt(a), np(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Vm(r, n.precedence, e));
		return t.instance;
	}
	function Vm(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Hm(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function Um(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Wm = null;
	function Gm(e, t, n) {
		if (Wm === null) {
			var r = /* @__PURE__ */ new Map(), i = Wm = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Wm, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[Tt] || a[yt] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Km(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function qm(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				switch (t.rel) {
					case "stylesheet": return e = t.disabled, typeof t.precedence == "string" && e == null;
					default: return !0;
				}
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function Jm(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function Ym(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function Xm(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function Zm(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Xm(t), e.suspenseyImages.push(t)), e = rh.bind(e), t.decode().then(e, e));
	}
	function Qm(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Pm(r.href), a = t.querySelector(Fm(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = nh.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, jt(a);
					return;
				}
				a = t.ownerDocument || t, r = Im(r), (i = vm.get(i)) && Hm(r, i), a = a.createElement("link"), jt(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), np(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = nh.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var $m = 0;
	function eh(e, t) {
		return e.stylesheets && e.count === 0 && ah(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && ah(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && $m === 0 && ($m = 62500 * op());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ah(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > $m ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function th(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) ah(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function nh() {
		this.count--, th(this);
	}
	function rh() {
		this.imgCount--, th(this);
	}
	var ih = null;
	function ah(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, ih = /* @__PURE__ */ new Map(), t.forEach(oh, e), ih = null, nh.call(e));
	}
	function oh(e, t) {
		if (!(t.state.loading & 4)) {
			var n = ih.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), ih.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = nh.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var sh = {
		$$typeof: F,
		Provider: null,
		Consumer: null,
		_currentValue: pe,
		_currentValue2: pe,
		_threadCount: 0
	};
	function ch(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ct(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ct(0), this.hiddenUpdates = ct(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function lh(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new ch(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = yi(3, null, null, t), e.current = a, a.stateNode = e, t = ba(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, no(a), e;
	}
	function uh(e) {
		return e ? (e = _i, e) : _i;
	}
	function dh(e, t, n, r, i, a) {
		i = uh(i), r.context === null ? r.context = i : r.pendingContext = i, r = io(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = ao(e, r, t), n !== null && (Md(n, e, t), oo(n, e, t));
	}
	function fh(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function ph(e, t) {
		fh(e, t), (e = e.alternate) && fh(e, t);
	}
	function mh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = mi(e, 67108864);
			t !== null && Md(t, e, 67108864), ph(e, 67108864);
		}
	}
	function hh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = kd();
			t = mt(t);
			var n = mi(e, t);
			n !== null && Md(n, e, t), ph(e, t);
		}
	}
	var gh = !0;
	function _h(e, t, n, r) {
		var i = z.T;
		z.T = null;
		var a = fe.p;
		try {
			fe.p = 2, yh(e, t, n, r);
		} finally {
			fe.p = a, z.T = i;
		}
	}
	function vh(e, t, n, r) {
		var i = z.T;
		z.T = null;
		var a = fe.p;
		try {
			fe.p = 8, yh(e, t, n, r);
		} finally {
			fe.p = a, z.T = i;
		}
	}
	function yh(e, t, n, r) {
		if (gh) {
			var i = bh(r);
			if (i === null) Gf(e, t, r, xh, n), Mh(e, r);
			else if (Ph(i, e, t, n, r)) r.stopPropagation();
			else if (Mh(e, r), t & 4 && -1 < jh.indexOf(e)) {
				for (; i !== null;) {
					var a = kt(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = nt(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - Ye(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									wf(a), !(qu & 6) && (md = Le() + 500, Tf(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = mi(a, 2), s !== null && Md(s, a, 2), Ld(), ph(a, 2);
					}
					if (a = bh(r), a === null && Gf(e, t, r, xh, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Gf(e, t, r, null, n);
		}
	}
	function bh(e) {
		return e = pn(e), Sh(e);
	}
	var xh = null;
	function Sh(e) {
		if (xh = null, e = Ot(e), e !== null) {
			var t = o(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = s(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = c(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return xh = e, null;
	}
	function Ch(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (Re()) {
				case ze: return 2;
				case Be: return 8;
				case Ve:
				case He: return 32;
				case Ue: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var wh = !1, Th = null, Eh = null, Dh = null, Oh = /* @__PURE__ */ new Map(), kh = /* @__PURE__ */ new Map(), Ah = [], jh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Mh(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				Th = null;
				break;
			case "dragenter":
			case "dragleave":
				Eh = null;
				break;
			case "mouseover":
			case "mouseout":
				Dh = null;
				break;
			case "pointerover":
			case "pointerout":
				Oh.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": kh.delete(t.pointerId);
		}
	}
	function Nh(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = kt(t), t !== null && mh(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Ph(e, t, n, r, i) {
		switch (t) {
			case "focusin": return Th = Nh(Th, e, t, n, r, i), !0;
			case "dragenter": return Eh = Nh(Eh, e, t, n, r, i), !0;
			case "mouseover": return Dh = Nh(Dh, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return Oh.set(a, Nh(Oh.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, kh.set(a, Nh(kh.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Fh(e) {
		var t = Ot(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, _t(e.priority, function() {
							hh(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, _t(e.priority, function() {
							hh(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Ih(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = bh(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				fn = r, n.target.dispatchEvent(r), fn = null;
			} else return t = kt(n), t !== null && mh(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Lh(e, t, n) {
		Ih(e) && n.delete(t);
	}
	function Rh() {
		wh = !1, Th !== null && Ih(Th) && (Th = null), Eh !== null && Ih(Eh) && (Eh = null), Dh !== null && Ih(Dh) && (Dh = null), Oh.forEach(Lh), kh.forEach(Lh);
	}
	function zh(e, n) {
		e.blockedOn === n && (e.blockedOn = null, wh || (wh = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, Rh)));
	}
	var Bh = null;
	function Vh(e) {
		Bh !== e && (Bh = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			Bh === e && (Bh = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (Sh(r || n) === null) continue;
					break;
				}
				var a = kt(n);
				a !== null && (e.splice(t, 3), t -= 3, Gs(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Hh(e) {
		function t(t) {
			return zh(t, e);
		}
		Th !== null && zh(Th, e), Eh !== null && zh(Eh, e), Dh !== null && zh(Dh, e), Oh.forEach(t), kh.forEach(t);
		for (var n = 0; n < Ah.length; n++) {
			var r = Ah[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < Ah.length && (n = Ah[0], n.blockedOn === null);) Fh(n), n.blockedOn === null && Ah.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[bt] || null;
			if (typeof a == "function") o || Vh(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[bt] || null) s = o.formAction;
					else if (Sh(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Vh(n);
			}
		}
	}
	function Uh() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Wh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.render = Wh.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		var n = t.current;
		dh(n, kd(), e, t, null, null);
	}, Gh.prototype.unmount = Wh.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			dh(e.current, 2, null, e, null, null), Ld(), t[H] = null;
		}
	};
	function Gh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = gt();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < Ah.length && t !== 0 && t < Ah[n].priority; n++);
			Ah.splice(n, 0, e), n === 0 && Fh(e);
		}
	};
	var Kh = n.version;
	if (Kh !== "19.3.1") throw Error(i(527, Kh, "19.3.1"));
	fe.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = d(t), e = e === null ? null : p(e), e = e === null ? null : e.stateNode, e;
	};
	var qh = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: z,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var Jh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Jh.isDisabled && Jh.supportsFiber) try {
			Ke = Jh.inject(qh), qe = Jh;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = mc, s = hc, c = gc;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = lh(e, 1, !1, null, null, n, r, null, o, s, c, Uh), e[H] = t.current, Uf(e), new Wh(t);
	};
})), g = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = h();
})), _ = /* @__PURE__ */ c(u(), 1), v = g(), y = {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 100 60",
	fill: "none"
}, b = 1.66666, x = (e) => e.map(([e, t, n], r) => (0, _.createElement)(e, {
	key: `svg-${r}`,
	...t
}, n ? x(n) : void 0)), S = (e, t, n) => {
	let r = (0, _.forwardRef)(({ variant: t = "light", size: r = 24, title: i, className: a, children: o, ...s }, c) => {
		let l = typeof r == "number" ? r : parseFloat(String(r)) || 24, u = Math.round(l * b * 100) / 100;
		return (0, _.createElement)("svg", {
			ref: c,
			...y,
			width: u,
			height: l,
			className: [
				"tabler-payment",
				`tabler-payment-${e}`,
				a
			].filter(Boolean).join(" "),
			...s
		}, [
			i && (0, _.createElement)("title", { key: "svg-title" }, i),
			...x(n[t]),
			...Array.isArray(o) ? o : o ? [o] : []
		]);
	});
	return r.displayName = `Payment${t}`, r;
}, C = S("neteller", "Neteller", {
	light: [["path", {
		fill: "#fff",
		d: "M0 0h100v60H0z"
	}], ["path", {
		fill: "#8DC640",
		d: "M84.65 29.14q-.66.46-2 .46h-.9l.69-3.63h.65q1.12 0 1.67.35c.3.2.64.57.64 1.27 0 .86-.4 1.31-.75 1.55M31.44 33.7h-6.9l.44-2.38h4.33l.5-2.67h-4.3l.42-2.35h6.89zm56.93-9.45q-1.53-1.02-4.56-1.02h-5.28L76.57 33.7h-6.9l.44-2.37h4.16l.5-2.67H70.6l.44-2.36h4.29l.57-3.07h-8.7l-1.86 9.93h-3.2l1.88-9.93h-4.55l-1.86 9.93h-3.12l1.88-9.93h-4.55L49.86 33.7H42.9l.44-2.37h4.18l.5-2.66h-4.18l.44-2.37h4.33l.57-3.07H22.05l-1.54 8.3-3.08-8.3h-4.72l-2.54 13.54h4.5l1.55-8.53 2.98 8.54h16.16l1.97-10.48h2.53l-1.97 10.47h42.52l1.23-6.61 2 6.61h4.51l-2.06-5.4.47-.1a4 4 0 0 0 2.42-1.4q.84-1.07.85-2.73 0-1.91-1.46-2.89"
	}]],
	dark: [["path", {
		fill: "#8DC640",
		d: "M0 0h100v60H0z"
	}], ["path", {
		fill: "#fff",
		d: "M84.65 29.14q-.66.46-2 .46h-.9l.69-3.63h.65q1.12 0 1.67.35c.3.2.64.57.64 1.27 0 .86-.4 1.31-.75 1.55M31.44 33.7h-6.9l.44-2.38h4.33l.5-2.67h-4.3l.42-2.35h6.89zm56.93-9.45q-1.53-1.02-4.56-1.02h-5.28L76.57 33.7h-6.9l.44-2.37h4.16l.5-2.67H70.6l.44-2.36h4.29l.57-3.07h-8.7l-1.86 9.93h-3.2l1.88-9.93h-4.55l-1.86 9.93h-3.12l1.88-9.93h-4.55L49.86 33.7H42.9l.44-2.37h4.18l.5-2.66h-4.18l.44-2.37h4.33l.57-3.07H22.05l-1.54 8.3-3.08-8.3h-4.72l-2.54 13.54h4.5l1.55-8.53 2.98 8.54h16.16l1.97-10.48h2.53l-1.97 10.47h42.52l1.23-6.61 2 6.61h4.51l-2.06-5.4.47-.1a4 4 0 0 0 2.42-1.4q.84-1.07.85-2.73 0-1.91-1.46-2.89"
	}]]
}), w = S("paysafecard", "Paysafecard", {
	light: [["path", {
		fill: "#fff",
		d: "M0 0h100v60H0z"
	}], ["path", {
		fill: "#0036C2",
		d: "M74 30q0 .28-.19.47L58.47 45.9a.3.3 0 0 1-.23.1h-.1a.3.3 0 0 1-.3-.2l-.02-.13V30.01q0 .27-.2.46L42.39 45.8a.7.7 0 0 1-.46.19h-.02a.7.7 0 0 1-.45-.19L26.19 30.47a.7.7 0 0 1-.19-.46V30q0-.26.19-.45L41.44 14.2q.2-.18.46-.19h.02q.26 0 .45.19l15.25 15.34a.7.7 0 0 1 .2.46V14.32c0-.18.14-.32.32-.32h.1q.12 0 .22.1l15.35 15.43a.7.7 0 0 1 .19.46"
	}]],
	dark: [["path", {
		fill: "#0036C2",
		d: "M0 0h100v60H0z"
	}], ["path", {
		fill: "#fff",
		d: "M74 30q0 .28-.19.47L58.47 45.9a.3.3 0 0 1-.23.1h-.1a.3.3 0 0 1-.3-.2l-.02-.13V30.01q0 .27-.2.46L42.39 45.8a.7.7 0 0 1-.46.19h-.02a.7.7 0 0 1-.45-.19L26.19 30.47a.7.7 0 0 1-.19-.46V30q0-.26.19-.45L41.44 14.2q.2-.18.46-.19h.02q.26 0 .45.19l15.25 15.34a.7.7 0 0 1 .2.46V14.32c0-.18.14-.32.32-.32h.1q.12 0 .22.1l15.35 15.43a.7.7 0 0 1 .19.46"
	}]]
}), T = S("sepa", "Sepa", {
	light: [
		["path", {
			fill: "#fff",
			d: "M0 0h100v60H0z"
		}],
		["path", {
			fill: "#0B4A8E",
			d: "m14.04 40.58.74-.07q.06.38.27.54a.8.8 0 0 0 .55.18q.37 0 .55-.16a.5.5 0 0 0 .19-.36.4.4 0 0 0-.08-.23 1 1 0 0 0-.27-.16q-.3-.1-.61-.16-.6-.16-.85-.37a.97.97 0 0 1-.18-1.3q.15-.24.46-.37.3-.13.74-.13.7 0 1.07.3.35.33.37.84l-.76.03q-.05-.3-.2-.42-.15-.13-.49-.13a1 1 0 0 0-.51.14.3.3 0 0 0-.1.36l.08.1q.15.12.7.25t.82.27.42.38.15.6a1.1 1.1 0 0 1-.7 1.03q-.32.15-.8.14-.72 0-1.1-.33-.37-.33-.46-.97m3.84-1.49h.73v2.72h-.73zm0-1.04h.73v.67h-.73zm4.1 3.76h-.72v-1.39q0-.44-.05-.57a.4.4 0 0 0-.4-.27.6.6 0 0 0-.33.1.5.5 0 0 0-.2.27q-.06.16-.06.63v1.23h-.72V39.1h.67v.4a1.1 1.1 0 0 1 1.33-.38 1 1 0 0 1 .3.22q.1.15.14.3.04.17.04.49zm1.46-1.42q0 .44.17.64a.5.5 0 0 0 .4.2.6.6 0 0 0 .45-.2 1 1 0 0 0 .18-.62q0-.44-.17-.63a.6.6 0 0 0-.67-.15l-.19.15q-.17.2-.17.61m-.65 1.6.82.09q.03.15.1.2.1.09.32.09.3 0 .42-.09.1-.06.15-.18.03-.09.03-.33v-.4a1 1 0 0 1-.8.44 1 1 0 0 1-.88-.46 1.6 1.6 0 0 1-.25-.92q0-.67.33-1.05a1.1 1.1 0 0 1 1.3-.24 1 1 0 0 1 .35.33v-.38h.67v2.44q0 .5-.08.73a1 1 0 0 1-.22.37 1 1 0 0 1-.38.21q-.3.1-.6.08-.7 0-1-.24a.8.8 0 0 1-.28-.6zm3.43-3.94h.72v3.76h-.72zm3.24 2.17a.7.7 0 0 0-.16-.48.5.5 0 0 0-.38-.17.5.5 0 0 0-.4.18.7.7 0 0 0-.14.47zm-.04.73.72.12q-.12.38-.44.6-.3.2-.75.2-.7 0-1.05-.46a1.6 1.6 0 0 1-.27-.94q0-.67.35-1.06.36-.39.9-.39.6 0 .96.4.34.43.33 1.24h-1.8q0 .33.17.5a.6.6 0 0 0 .42.18q.15 0 .29-.1a1 1 0 0 0 .17-.29m3.12.86v-3.76h2.78v.64H33.3v.83h1.88v.64H33.3v1.02h2.1v.63zm5.44 0v-.4a1.1 1.1 0 0 1-1.4.35.7.7 0 0 1-.32-.34 2 2 0 0 1-.1-.6v-1.73h.73v1.25q0 .57.04.7.03.14.14.21.1.08.27.08a.6.6 0 0 0 .53-.36q.05-.15.05-.73v-1.15h.73v2.72zm2.25 0h-.72v-2.72h.67v.39q.18-.27.31-.37a1 1 0 0 1 .31-.09q.25 0 .48.14l-.22.63a1 1 0 0 0-.34-.12.4.4 0 0 0-.26.09q-.1.07-.17.3a4 4 0 0 0-.06.9zm2.08-1.36q0 .4.19.62a.6.6 0 0 0 .47.22.6.6 0 0 0 .48-.22q.2-.21.19-.62a1 1 0 0 0-.2-.62.6.6 0 0 0-.47-.22.6.6 0 0 0-.47.22q-.2.21-.2.62m-.74-.04q0-.36.17-.7t.5-.51.73-.18a1.36 1.36 0 0 1 1.4 1.42q0 .63-.4 1.03t-1 .4q-.37 0-.7-.16a1 1 0 0 1-.53-.5 2 2 0 0 1-.17-.8m5.92-1.72v1.07h.41q.45 0 .6-.06a.5.5 0 0 0 .32-.48.5.5 0 0 0-.42-.51l-.55-.02zm-.76 3.12v-3.76h1.22q.69 0 .9.06.32.09.54.37.21.28.21.73 0 .34-.12.58a1 1 0 0 1-.32.37q-.2.14-.4.18a4 4 0 0 1-.78.05h-.49v1.42zm5.15-1.3-.44.1q-.3.08-.4.13a.3.3 0 0 0-.13.26q0 .15.1.26a.4.4 0 0 0 .3.11.6.6 0 0 0 .37-.13.5.5 0 0 0 .17-.24q.03-.1.03-.35zm-.97-.6-.65-.11q.1-.4.38-.59.27-.18.8-.19.48 0 .72.12.2.1.33.29.1.17.1.64l-.01.84q0 .38.03.54t.13.36h-.72l-.09-.3a1 1 0 0 1-.4.28q-.2.09-.44.09a1 1 0 0 1-.66-.23.8.8 0 0 1-.14-.99 1 1 0 0 1 .31-.28q.2-.1.58-.17.5-.1.7-.17v-.08q0-.21-.1-.3t-.4-.09q-.15 0-.3.08a.5.5 0 0 0-.17.27m2.2-.82h.76l.65 1.93.64-1.93h.74l-1.13 3.1q-.07.2-.18.36a.8.8 0 0 1-.47.33q-.16.04-.37.04a2 2 0 0 1-.4-.04l-.08-.57q.18.04.31.04.26 0 .37-.15.13-.15.19-.38zm3.36 0h.66v.37q.36-.44.85-.44a1 1 0 0 1 .46.11q.2.12.31.33.18-.22.39-.33.21-.1.44-.1.3 0 .51.12.2.12.31.35.08.16.08.57v1.74h-.73v-1.56q0-.4-.07-.52a.3.3 0 0 0-.3-.16q-.15 0-.3.1a.5.5 0 0 0-.18.27q-.06.17-.06.56v1.31h-.73v-1.5q0-.4-.03-.5a.3.3 0 0 0-.12-.18.4.4 0 0 0-.22-.06.5.5 0 0 0-.3.1.5.5 0 0 0-.2.25q-.05.16-.05.57v1.32h-.72zm6.5 1.13q0-.3-.17-.48a.5.5 0 0 0-.37-.17.5.5 0 0 0-.4.18.7.7 0 0 0-.15.47zm-.04.73.71.12q-.12.38-.44.6-.3.2-.75.2-.7 0-1.05-.46a1.6 1.6 0 0 1-.27-.94q0-.67.36-1.06.35-.39.9-.39.6 0 .95.4.36.43.34 1.24h-1.81q0 .33.18.5a.6.6 0 0 0 .42.18q.16 0 .28-.1a.6.6 0 0 0 .18-.29m3.97.86h-.73v-1.39q0-.44-.04-.57a.4.4 0 0 0-.4-.27.6.6 0 0 0-.34.1.5.5 0 0 0-.2.27 2 2 0 0 0-.05.63v1.23h-.72V39.1h.66v.4a1.1 1.1 0 0 1 1.34-.38 1 1 0 0 1 .3.22l.14.3q.03.17.03.49zm2.14-2.73v.57h-.5v1.1q0 .34.02.4 0 .05.06.09l.12.03a1 1 0 0 0 .29-.07l.06.56a1.4 1.4 0 0 1-.92.04.5.5 0 0 1-.22-.17 1 1 0 0 1-.1-.28l-.03-.5v-1.2h-.32v-.57h.32v-.54l.73-.43v.97zm.4 1.95.73-.1q.05.2.18.3.15.12.4.12.27 0 .42-.1a.2.2 0 0 0 .1-.2.2.2 0 0 0-.06-.14l-.24-.1a4 4 0 0 1-1.11-.35.7.7 0 0 1-.33-.61q0-.36.28-.6.3-.24.87-.24t.84.18q.28.2.38.54l-.68.13a.4.4 0 0 0-.17-.25.6.6 0 0 0-.35-.08q-.3 0-.41.08a.2.2 0 0 0-.09.14q0 .09.08.14.1.05.67.2.6.15.8.32.23.2.23.54a.8.8 0 0 1-.3.65q-.31.27-.93.27-.56 0-.88-.23a1 1 0 0 1-.43-.6m6.94-.71-.52-1.4-.51 1.4zm1.4 1.48h-.82l-.33-.85h-1.51l-.31.85H74l1.45-3.76h.8zm1.24 0h-.73V39.1h.67v.39q.18-.27.31-.37.14-.09.32-.09.25 0 .47.14l-.22.63a1 1 0 0 0-.34-.12.4.4 0 0 0-.26.09q-.1.07-.16.3a4 4 0 0 0-.06.9zm3.13-1.59q0-.3-.17-.48a.5.5 0 0 0-.37-.17.5.5 0 0 0-.4.18.7.7 0 0 0-.15.47zm-.04.73.72.12q-.13.38-.44.6-.3.2-.75.2-.72 0-1.06-.46a1.6 1.6 0 0 1-.27-.94q0-.67.36-1.06.34-.39.9-.39.6 0 .95.4.36.43.34 1.24h-1.8q0 .33.17.5a.6.6 0 0 0 .42.18q.16 0 .28-.1a.6.6 0 0 0 .18-.29m3-.44-.44.1q-.3.08-.4.13a.3.3 0 0 0-.14.26q0 .15.12.26.11.1.28.11a.6.6 0 0 0 .54-.37 1 1 0 0 0 .03-.35zm-.98-.6-.65-.11a1 1 0 0 1 .39-.59q.26-.18.8-.19.47 0 .71.12a.7.7 0 0 1 .33.29q.1.17.1.64v.84q0 .38.03.54t.13.36h-.72l-.1-.3a1.1 1.1 0 0 1-.84.37 1 1 0 0 1-.66-.23.8.8 0 0 1-.24-.58q0-.23.11-.41a1 1 0 0 1 .3-.28q.2-.1.58-.17.5-.1.7-.17v-.08q0-.21-.1-.3t-.4-.09q-.15 0-.3.08a.5.5 0 0 0-.17.27M30 23.3h-4.92q0-1.2-.28-1.62-.44-.62-2.43-.62-1.93 0-2.55.36-.63.35-.62 1.54 0 1.07.55 1.4.39.26 1.05.3l1 .06q3.2.21 3.97.3 2.53.26 3.66 1.34.9.85 1.07 2.22.1.82.1 1.85a10 10 0 0 1-.46 3.48q-.82 2.03-3.7 2.55-1.2.23-3.67.23-4.14 0-5.76-.5a3.8 3.8 0 0 1-2.64-2.45q-.35-1.02-.35-3.43h4.92v.41q0 1.27.74 1.65.51.26 1.23.27h1.8q1.4 0 1.77-.15.67-.26.9-.86.1-.36.1-.94.01-1.3-.94-1.58-.34-.12-3.3-.31-1.64-.1-3.27-.33-2.4-.45-3.22-1.86-.7-1.2-.7-3.63 0-1.85.38-2.96.38-1.12 1.23-1.7 1.25-.9 3.18-1.04 1.8-.15 3.58-.15 3.1 0 4.41.36 3.22.86 3.22 4.84 0 .32-.05.97m26.92 3.75h3.3a6 6 0 0 0 1.91-.24q.47-.26.63-1.03.1-.52.1-1.54 0-1.24-.2-1.85-.3-.84-1.37-1.03a10 10 0 0 0-1.02-.03h-3.35zm-5.29 9.64V17.02h9.86q2.02 0 3.1.33a4.8 4.8 0 0 1 3.26 3.12q.43 1.24.43 3.73 0 3-.48 4.3-.95 2.58-3.9 2.98-.34.05-2.94.1l-.88.03h-3.16v5.07zm26.89-7.23-2.48-8.52-2.4 8.52zm1.05 3.83H72.5l-.95 3.4h-5.48l5.9-19.66h7.99l5.97 19.66h-5.35z"
		}],
		["path", {
			fill: "#F6BC25",
			d: "M44.34 19.79a7 7 0 0 1 5.4 2.58l1.14-2.45A10 10 0 0 0 44 17.19a9.9 9.9 0 0 0-9.2 6.09h-2.22l-1.31 2.81h2.86a10 10 0 0 0 0 1.75H32.7l-1.31 2.82h3.48a9.9 9.9 0 0 0 9.13 5.9c2.06 0 3.98-.61 5.57-1.67v-3.45a6.95 6.95 0 0 1-11.06-.78h7.28l1.31-2.82h-9.67a7 7 0 0 1-.04-1.75h10.53l1.31-2.81H38.3a7 7 0 0 1 6.04-3.5"
		}]
	],
	dark: [
		["path", {
			fill: "#0B4A8E",
			d: "M0 0h100v60H0z"
		}],
		["path", {
			fill: "#fff",
			d: "m13.04 40.58.74-.07q.06.38.27.54a.8.8 0 0 0 .55.18q.37 0 .55-.16a.5.5 0 0 0 .19-.36.3.3 0 0 0-.08-.23 1 1 0 0 0-.27-.16q-.3-.1-.61-.16-.6-.16-.85-.37a1 1 0 0 1-.18-1.3q.15-.24.46-.37.3-.13.74-.13.7 0 1.07.3.35.33.37.84l-.76.03q-.05-.3-.2-.42-.15-.13-.49-.13a1 1 0 0 0-.51.14.3.3 0 0 0-.1.36l.08.1q.15.12.7.25t.82.27.42.38.15.6a1.1 1.1 0 0 1-.7 1.03q-.32.15-.8.14-.72 0-1.1-.33-.37-.33-.46-.97m3.84-1.49h.73v2.72h-.73zm0-1.04h.73v.67h-.73zm4.1 3.76h-.72v-1.39q0-.44-.05-.57a.4.4 0 0 0-.4-.27.6.6 0 0 0-.33.1.5.5 0 0 0-.2.27q-.06.16-.06.63v1.23h-.72V39.1h.67v.4a1.1 1.1 0 0 1 1.33-.38 1 1 0 0 1 .3.22q.1.15.14.3.04.17.04.49zm1.46-1.42q0 .44.17.64a.5.5 0 0 0 .4.2.6.6 0 0 0 .45-.2 1 1 0 0 0 .18-.62q0-.44-.17-.63a.6.6 0 0 0-.67-.15l-.19.15q-.17.2-.17.61m-.65 1.6.82.09q.03.15.1.2.1.09.32.09.3 0 .42-.09.1-.06.15-.18.03-.09.03-.33v-.4a1 1 0 0 1-.8.44 1 1 0 0 1-.88-.46 1.6 1.6 0 0 1-.25-.92q0-.67.33-1.05a1.1 1.1 0 0 1 1.3-.24 1 1 0 0 1 .35.33v-.38h.67v2.44q0 .5-.08.73a1 1 0 0 1-.22.37 1 1 0 0 1-.38.21q-.3.1-.6.08-.7 0-1-.24a.8.8 0 0 1-.28-.6zm3.43-3.94h.72v3.76h-.72zm3.24 2.17a.7.7 0 0 0-.16-.48.5.5 0 0 0-.38-.17.5.5 0 0 0-.4.18.7.7 0 0 0-.14.47zm-.04.73.72.12q-.12.38-.44.6-.3.2-.75.2-.7 0-1.05-.46a1.6 1.6 0 0 1-.27-.94q0-.67.35-1.06.36-.39.9-.39.6 0 .96.4.34.43.33 1.24h-1.8q0 .33.17.5a.6.6 0 0 0 .42.18q.15 0 .29-.1a1 1 0 0 0 .17-.29m3.12.86v-3.76h2.78v.64H32.3v.83h1.88v.64H32.3v1.02h2.1v.63zm5.44 0v-.4a1.1 1.1 0 0 1-1.4.35.7.7 0 0 1-.32-.34 2 2 0 0 1-.1-.6v-1.73h.73v1.25q0 .57.04.7.03.14.14.21.1.08.27.08a.6.6 0 0 0 .53-.36q.05-.15.05-.73v-1.15h.73v2.72zm2.25 0h-.72v-2.72h.67v.39q.18-.27.31-.37a1 1 0 0 1 .31-.09q.25 0 .48.14l-.22.63a1 1 0 0 0-.34-.12.4.4 0 0 0-.26.09q-.1.07-.17.3a4 4 0 0 0-.06.9zm2.08-1.36q0 .4.19.62a.6.6 0 0 0 .47.22.6.6 0 0 0 .48-.22q.2-.21.19-.62a1 1 0 0 0-.2-.62.6.6 0 0 0-.47-.22.6.6 0 0 0-.47.22q-.2.21-.2.62m-.74-.04q0-.36.17-.7t.5-.51.73-.18a1.36 1.36 0 0 1 1.4 1.42q0 .63-.4 1.03t-1 .4q-.37 0-.7-.16a1 1 0 0 1-.53-.5 2 2 0 0 1-.17-.8m5.92-1.72v1.07h.41q.45 0 .6-.06a.5.5 0 0 0 .32-.48.5.5 0 0 0-.42-.51l-.55-.02zm-.76 3.12v-3.76h1.22q.69 0 .9.06.32.09.54.37.21.28.21.73 0 .34-.12.58a1 1 0 0 1-.32.37q-.2.14-.4.18a4 4 0 0 1-.78.05h-.49v1.42zm5.15-1.3-.44.1q-.3.08-.4.13a.3.3 0 0 0-.13.26q0 .15.1.26a.4.4 0 0 0 .3.11.6.6 0 0 0 .37-.13.5.5 0 0 0 .17-.24q.03-.1.03-.35zm-.97-.6-.65-.11q.1-.4.38-.59.27-.18.8-.19.48 0 .72.12.2.1.33.29.1.17.1.64l-.01.84q0 .38.03.54t.13.36h-.72l-.09-.3a1 1 0 0 1-.4.28q-.2.09-.44.09a1 1 0 0 1-.66-.23.8.8 0 0 1-.14-.99 1 1 0 0 1 .31-.28q.2-.1.58-.17.5-.1.7-.17v-.08q0-.21-.1-.3t-.4-.09q-.15 0-.3.08a.5.5 0 0 0-.17.27m2.2-.82h.76l.65 1.93.64-1.93h.74l-1.13 3.1q-.07.2-.18.36a.8.8 0 0 1-.47.33q-.16.04-.37.04a2 2 0 0 1-.4-.04l-.08-.57q.18.04.31.04.26 0 .37-.15.13-.15.19-.38zm3.36 0h.66v.37q.36-.44.85-.44a1 1 0 0 1 .46.11q.2.12.31.33.18-.22.39-.33.21-.1.44-.1.3 0 .51.12.2.12.31.35.08.16.08.57v1.74h-.73v-1.56q0-.4-.07-.52a.3.3 0 0 0-.3-.16q-.15 0-.3.1a.5.5 0 0 0-.18.27q-.06.17-.06.56v1.31h-.73v-1.5q0-.4-.03-.5a.3.3 0 0 0-.12-.18.4.4 0 0 0-.22-.06.5.5 0 0 0-.3.1.5.5 0 0 0-.2.25q-.05.16-.05.57v1.32h-.72zm6.5 1.13q0-.3-.17-.48a.5.5 0 0 0-.37-.17.5.5 0 0 0-.4.18.7.7 0 0 0-.15.47zm-.04.73.71.12q-.12.38-.44.6-.3.2-.75.2-.7 0-1.05-.46a1.6 1.6 0 0 1-.27-.94q0-.67.36-1.06.35-.39.9-.39.6 0 .95.4.36.43.34 1.24h-1.81q0 .33.18.5a.6.6 0 0 0 .42.18q.16 0 .28-.1a.6.6 0 0 0 .18-.29m3.97.86h-.73v-1.39q0-.44-.04-.57a.4.4 0 0 0-.4-.27.6.6 0 0 0-.34.1.5.5 0 0 0-.2.27 2 2 0 0 0-.05.63v1.23h-.73V39.1h.67v.4a1.1 1.1 0 0 1 1.34-.38 1 1 0 0 1 .3.22l.14.3q.03.17.03.49zm2.14-2.73v.57h-.5v1.1q0 .34.02.4 0 .05.06.09l.12.03a1 1 0 0 0 .29-.07l.06.56a1.4 1.4 0 0 1-.92.04l-.22-.17a1 1 0 0 1-.1-.28l-.03-.5v-1.2h-.32v-.57h.32v-.54l.73-.43v.97zm.4 1.95.73-.1q.05.2.18.3.15.12.4.12.27 0 .42-.1a.2.2 0 0 0 .1-.2.2.2 0 0 0-.06-.14l-.24-.1a4 4 0 0 1-1.11-.35.7.7 0 0 1-.33-.61q0-.36.28-.6.3-.24.87-.24t.84.18q.28.2.38.54l-.68.13a.4.4 0 0 0-.17-.25.6.6 0 0 0-.35-.08q-.3 0-.41.08a.2.2 0 0 0-.09.14q0 .09.08.14.1.05.67.2.6.15.8.32.23.2.23.54a.8.8 0 0 1-.3.65q-.31.27-.93.27-.56 0-.88-.23a1 1 0 0 1-.43-.6m6.94-.71-.52-1.4-.51 1.4zm1.4 1.48h-.82l-.33-.85h-1.51l-.31.85H73l1.45-3.76h.8zm1.24 0h-.73V39.1h.67v.39q.18-.27.31-.37.14-.09.32-.09.25 0 .47.14l-.22.63a1 1 0 0 0-.34-.12.4.4 0 0 0-.26.09q-.1.07-.16.3a4 4 0 0 0-.06.9zm3.13-1.59q0-.3-.17-.48a.5.5 0 0 0-.37-.17.5.5 0 0 0-.4.18.7.7 0 0 0-.15.47zm-.04.73.72.12q-.13.38-.44.6-.3.2-.75.2-.72 0-1.06-.46a1.6 1.6 0 0 1-.27-.94q0-.67.36-1.06.34-.39.9-.39.6 0 .95.4.36.43.34 1.24h-1.8q0 .33.17.5a.6.6 0 0 0 .42.18q.16 0 .28-.1a.6.6 0 0 0 .18-.29m3-.44-.44.1q-.3.08-.4.13a.3.3 0 0 0-.14.26q0 .15.12.26.11.1.28.11a.6.6 0 0 0 .54-.37 1 1 0 0 0 .03-.35zm-.98-.6-.65-.11a1 1 0 0 1 .39-.59q.26-.18.8-.19.47 0 .71.12a.7.7 0 0 1 .33.29q.1.17.1.64v.84q0 .38.03.54t.13.36h-.72l-.1-.3a1.1 1.1 0 0 1-.84.37 1 1 0 0 1-.66-.23.8.8 0 0 1-.24-.58q0-.23.11-.41a1 1 0 0 1 .3-.28q.2-.1.58-.17.5-.1.7-.17v-.08q0-.21-.1-.3t-.4-.09q-.15 0-.3.08a.5.5 0 0 0-.17.27M29 23.3h-4.92q0-1.2-.28-1.62-.44-.62-2.43-.62-1.93 0-2.55.36-.63.35-.62 1.54 0 1.07.55 1.4.39.26 1.05.3l1 .06q3.2.21 3.97.3 2.53.26 3.66 1.34.9.85 1.07 2.22.1.82.1 1.85a10 10 0 0 1-.46 3.48q-.82 2.03-3.7 2.55-1.2.23-3.67.23-4.14 0-5.76-.5a3.8 3.8 0 0 1-2.64-2.45q-.35-1.02-.35-3.43h4.92v.41q0 1.27.74 1.65.51.26 1.23.27h1.8q1.4 0 1.77-.15.67-.26.9-.86.1-.36.1-.94.01-1.3-.94-1.58-.34-.12-3.3-.31-1.64-.1-3.27-.33-2.4-.45-3.22-1.86-.7-1.2-.7-3.63 0-1.85.38-2.96.38-1.12 1.23-1.7 1.25-.9 3.18-1.04 1.8-.15 3.58-.15 3.1 0 4.41.36 3.22.86 3.22 4.84 0 .32-.05.97m26.92 3.75h3.3a6 6 0 0 0 1.91-.24q.47-.26.63-1.03.1-.52.1-1.54 0-1.24-.2-1.85-.3-.84-1.37-1.03a10 10 0 0 0-1.02-.03h-3.35zm-5.29 9.64V17.02h9.86q2.02 0 3.1.33a4.8 4.8 0 0 1 3.26 3.12q.43 1.24.43 3.73 0 3-.48 4.3-.95 2.58-3.9 2.98-.34.05-2.94.1l-.88.03h-3.16v5.07zm26.89-7.23-2.48-8.52-2.4 8.52zm1.05 3.83H71.5l-.95 3.4h-5.48l5.9-19.66h7.99l5.97 19.66h-5.35z"
		}],
		["path", {
			fill: "#F6BC25",
			d: "M43.34 19.79a7 7 0 0 1 5.4 2.58l1.14-2.45A10 10 0 0 0 43 17.19a9.9 9.9 0 0 0-9.2 6.09h-2.22l-1.31 2.81h2.86a10 10 0 0 0 0 1.75H31.7l-1.31 2.82h3.48a9.9 9.9 0 0 0 9.13 5.9c2.06 0 3.98-.61 5.57-1.67v-3.45a6.95 6.95 0 0 1-11.06-.78h7.28l1.31-2.82h-9.67a7 7 0 0 1-.04-1.75h10.53l1.31-2.81H37.3a7 7 0 0 1 6.04-3.5"
		}]
	]
}), E = S("skrill", "Skrill", {
	light: [
		["path", {
			fill: "#fff",
			d: "M0 0h100v60H0z"
		}],
		["path", {
			fill: "url(#tabler-payments-skrill-light-a)",
			d: "m69 21.16 5.37-.96v20.57H69zm7.83 0v19.6h5.36V20.2zM61.4 40.76h5.36V25.72H61.4zM25.96 27.85c-.68-.05-2.25-.15-2.25-1.56 0-1.7 2.26-1.7 3.1-1.7 1.5 0 3.42.44 4.8.85 0 0 .77.27 1.42.54l.05.02v-4.66l-.08-.02a19 19 0 0 0-7.02-1.12c-6.04 0-8.17 3.52-8.17 6.53 0 1.74.75 5.83 7.66 6.3.6.04 2.15.13 2.15 1.6 0 1.2-1.27 1.92-3.42 1.92-2.35 0-4.62-.6-6-1.17v4.8c2.06.55 4.4.82 7.14.82 5.9 0 8.55-3.33 8.55-6.63 0-3.75-2.95-6.18-7.93-6.52m32.4-2.34c-4.95.16-7.46 2.38-7.46 6.8v8.46h5.4v-6.9c0-2.65.35-3.78 3.5-3.89v-4.4c-.55-.1-1.43-.07-1.43-.07m-14.53.2c-.12.3-.98 2.73-3.06 5.24V20.2l-5.53 1.1v19.46h5.53v-6.02c1.6 2.41 2.4 6.02 2.4 6.02h6.62c-.66-2.72-3.52-7.74-3.52-7.74a24 24 0 0 0 3.88-7.32zm20.23-1.43a2.65 2.65 0 0 0 0-5.28 2.64 2.64 0 1 0 0 5.28"
		}],
		[
			"defs",
			{},
			[[
				"linearGradient",
				{
					id: "tabler-payments-skrill-light-a",
					x1: "17.7",
					x2: "82.18",
					y1: "40.74",
					y2: "40.74",
					gradientUnits: "userSpaceOnUse"
				},
				[["stop", { stopColor: "#872166" }], ["stop", {
					offset: "1",
					stopColor: "#4F2455"
				}]]
			]]
		]
	],
	dark: [
		["path", {
			fill: "url(#tabler-payments-skrill-dark-a)",
			d: "M0 0h100v60H0z"
		}],
		["path", {
			fill: "#fff",
			d: "m69 21.16 5.37-.96v20.57H69zm7.83 0v19.6h5.36V20.2zM61.4 40.76h5.36V25.72H61.4zM25.96 27.85c-.68-.05-2.25-.15-2.25-1.56 0-1.7 2.26-1.7 3.1-1.7 1.5 0 3.42.44 4.8.85 0 0 .77.27 1.42.54l.05.02v-4.66l-.08-.02a19 19 0 0 0-7.02-1.12c-6.04 0-8.17 3.52-8.17 6.53 0 1.74.75 5.83 7.66 6.3.6.04 2.15.13 2.15 1.6 0 1.2-1.27 1.92-3.42 1.92-2.35 0-4.62-.6-6-1.17v4.8c2.06.55 4.4.82 7.14.82 5.9 0 8.55-3.33 8.55-6.63 0-3.75-2.95-6.18-7.93-6.52m32.4-2.34c-4.95.16-7.46 2.38-7.46 6.8v8.46h5.4v-6.9c0-2.65.35-3.78 3.5-3.89v-4.4c-.55-.1-1.43-.07-1.43-.07m-14.53.2c-.12.3-.98 2.73-3.06 5.24V20.2l-5.53 1.1v19.46h5.53v-6.02c1.6 2.41 2.4 6.02 2.4 6.02h6.62c-.66-2.72-3.52-7.74-3.52-7.74a24 24 0 0 0 3.88-7.32zm20.23-1.43a2.65 2.65 0 0 0 0-5.28 2.64 2.64 0 1 0 0 5.28"
		}],
		[
			"defs",
			{},
			[[
				"linearGradient",
				{
					id: "tabler-payments-skrill-dark-a",
					x1: "0",
					x2: "100",
					y1: "60",
					y2: "60",
					gradientUnits: "userSpaceOnUse"
				},
				[["stop", { stopColor: "#872166" }], ["stop", {
					offset: "1",
					stopColor: "#4F2455"
				}]]
			]]
		]
	]
}), D = S("trustly", "Trustly", {
	light: [
		["path", {
			fill: "#fff",
			d: "M0 0h100v60H0z"
		}],
		["path", {
			fill: "#000",
			d: "M38.93 36.1v-8.97H35.7V25h8.77v2.13h-3.23v8.98z"
		}],
		["path", {
			fill: "#000",
			d: "M44.1 36.1v-8.06h2.13v1.28c.5-1.08 1.16-1.28 1.86-1.28h.82v2.16h-.7c-1 0-1.9.58-1.9 2.35v3.56z"
		}],
		["path", {
			fill: "#000",
			d: "M49.92 33.16v-5.12h2.2v4.61c0 .95.46 1.65 1.4 1.65.92 0 1.5-.7 1.5-1.63v-4.63h2.2v8.07h-2.1v-1.02q-.8 1.2-2.33 1.2c-1.76 0-2.87-1.22-2.87-3.13"
		}],
		["path", {
			fill: "#000",
			d: "m58.16 33.84 1.92-.44c.1.62.6 1.1 1.55 1.1.75 0 1.16-.3 1.16-.69 0-.3-.17-.53-.93-.7l-1.26-.27c-1.61-.35-2.3-1.1-2.3-2.45 0-1.39 1.14-2.5 3.29-2.5 2.28 0 3.2 1.37 3.29 2.27l-1.94.43c-.09-.48-.44-1-1.4-1-.6 0-1.06.28-1.06.68q.02.48.62.6l1.84.43c1.4.32 2.06 1.16 2.06 2.34 0 1.28-1.02 2.62-3.35 2.62-2.56 0-3.4-1.54-3.49-2.42"
		}],
		["path", {
			fill: "#000",
			d: "M69.24 36.1c-1.43 0-2.39-.78-2.39-2.35v-3.77H65.5v-1.94h1.35v-1.8l2.21-.63v2.43h1.63v1.94h-1.63v3.37c0 .6.3.83.9.83h.85v1.93z"
		}],
		["path", {
			fill: "#000",
			d: "M72.01 36.1V25h2.2v11.1z"
		}],
		["path", {
			fill: "#000",
			d: "M80.87 28.04h2.36L79.86 39h-2.35l.92-2.9h-1.21L75 28.05h2.35l1.66 6.24z"
		}],
		["path", {
			fill: "#000",
			d: "M16.77 29.86h5.18v-4.13l4.13 4.13L21.95 34v2.12h5.02v-6.25h4.6V25h-14.8z"
		}]
	],
	dark: [
		["path", {
			fill: "#000",
			d: "M0 0h100v60H0z"
		}],
		["path", {
			fill: "#fff",
			d: "M38.93 36.1v-8.97H35.7V25h8.77v2.13h-3.23v8.98z"
		}],
		["path", {
			fill: "#fff",
			d: "M44.1 36.1v-8.06h2.13v1.28c.5-1.08 1.16-1.28 1.86-1.28h.82v2.16h-.7c-1 0-1.9.58-1.9 2.35v3.56z"
		}],
		["path", {
			fill: "#fff",
			d: "M49.92 33.16v-5.12h2.2v4.61c0 .95.46 1.65 1.4 1.65.92 0 1.5-.7 1.5-1.63v-4.63h2.2v8.07h-2.1v-1.02q-.8 1.2-2.33 1.2c-1.76 0-2.87-1.22-2.87-3.13"
		}],
		["path", {
			fill: "#fff",
			d: "m58.16 33.84 1.92-.44c.1.62.6 1.1 1.55 1.1.75 0 1.16-.3 1.16-.69 0-.3-.17-.53-.93-.7l-1.26-.27c-1.61-.35-2.3-1.1-2.3-2.45 0-1.39 1.14-2.5 3.29-2.5 2.28 0 3.2 1.37 3.29 2.27l-1.94.43c-.09-.48-.44-1-1.4-1-.6 0-1.06.28-1.06.68q.02.48.62.6l1.84.43c1.4.32 2.06 1.16 2.06 2.34 0 1.28-1.02 2.62-3.35 2.62-2.56 0-3.4-1.54-3.49-2.42"
		}],
		["path", {
			fill: "#fff",
			d: "M69.24 36.1c-1.43 0-2.39-.78-2.39-2.35v-3.77H65.5v-1.94h1.35v-1.8l2.21-.63v2.43h1.63v1.94h-1.63v3.37c0 .6.3.83.9.83h.85v1.93z"
		}],
		["path", {
			fill: "#fff",
			d: "M72.01 36.1V25h2.2v11.1z"
		}],
		["path", {
			fill: "#fff",
			d: "M80.87 28.04h2.36L79.86 39h-2.35l.92-2.9h-1.21L75 28.05h2.35l1.66 6.24z"
		}],
		["path", {
			fill: "#fff",
			d: "M16.77 29.86h5.18v-4.13l4.13 4.13L21.95 34v2.12h5.02v-6.25h4.6V25h-14.8z"
		}]
	]
}), O = (e) => e?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
// node_modules/.pnpm/lucide-react@1.69.0_@types+react@19.3.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
function k(e, t, n = []) {
	if (t == null) throw Error("[lucide]: iconNode is required when icon name is used");
	return {
		name: O(e),
		size: 24,
		node: t,
		...n.length > 0 ? { aliases: n } : {}
	};
}
// node_modules/.pnpm/lucide-react@1.69.0_@types+react@19.3.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
var A = (e) => {
	let t = "", n = !1;
	for (let r of e) r === "-" || r === "_" || r <= " " ? n = t.length > 0 : (t.length === 0 ? t += r.toLowerCase() : t += n ? r.toUpperCase() : r, n = !1);
	return t;
}, j = (e) => {
	let t = A(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, M = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim(), N = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
};
// node_modules/.pnpm/lucide-react@1.69.0_@types+react@19.3.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
function P(e) {
	return e != null;
}
function F(e, t = {}) {
	let n = t.attributeNames ?? {}, r = (e) => n[e] ?? e, i = e.size ?? e.width ?? N.width, a = e.size ?? e.height ?? N.height, o = e.aliases?.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => `lucide-${e}`) ?? [], s = [...e.name ? [`lucide-${e.name}`] : [], ...o], c = t.className?.split(" ").filter(Boolean) ?? [], l = t.includeDefaultClasses === !1 ? M(...c) : M("lucide", ...s, ...c), u = t.absoluteStrokeWidth ? Number(t.strokeWidth ?? N["stroke-width"]) * Number(e.size ?? e.width ?? N.width) / Number(t.size ?? t.width ?? N.width) : t.strokeWidth ?? N["stroke-width"];
	return [
		"svg",
		{
			...Object.entries(N).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
			..."color" in t && t.color && { [r("stroke")]: t.color },
			..."size" in t && P(t.size) && {
				[r("width")]: t.size,
				[r("height")]: t.size
			},
			..."width" in t && P(t.width) && { [r("width")]: t.width },
			..."height" in t && P(t.height) && { [r("height")]: t.height },
			[r("stroke-width")]: u,
			...l && { [r("class")]: l },
			[r("viewBox")]: `0 0 ${i} ${a}`,
			...t.hasA11yProp === !1 ? { [r("aria-hidden")]: "true" } : {},
			..."attributes" in t && t.attributes
		},
		e.node.map((e) => {
			let [n, i, a] = e, o = t.nonScalingStroke ? {
				[r("vector-effect")]: "non-scaling-stroke",
				...i
			} : i;
			return a ? [
				n,
				o,
				a
			] : [n, o];
		})
	];
}
// node_modules/.pnpm/lucide-react@1.69.0_@types+react@19.3.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
function ee(e, t = {}) {
	return F(e, {
		...t,
		attributeNames: {
			...t.attributeNames,
			class: "className",
			"stroke-width": "strokeWidth",
			"stroke-linecap": "strokeLinecap",
			"stroke-linejoin": "strokeLinejoin",
			"vector-effect": "vectorEffect"
		}
	});
}
// node_modules/.pnpm/lucide-react@1.69.0_@types+react@19.3.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
var te = (e) => {
	for (let t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
	return !1;
}, ne = (0, _.createContext)({}), I = () => (0, _.useContext)(ne), re = (0, _.forwardRef)(({ color: e, size: t, width: n, height: r, strokeWidth: i, absoluteStrokeWidth: a, nonScalingStroke: o, className: s = "", children: c, iconNode: l = [], icon: u = {
	node: l,
	aliases: [],
	size: 24
}, ...d }, f) => {
	let { size: p = 24, strokeWidth: m = 2, absoluteStrokeWidth: h = !1, nonScalingStroke: g = !1, color: v = "currentColor", className: y = "" } = I() ?? {}, b = !!c || te(d), [x, S, C = []] = ee(u, {
		color: e ?? v,
		width: n ?? t ?? p,
		height: r ?? t ?? p,
		strokeWidth: i ?? m,
		absoluteStrokeWidth: a ?? h,
		nonScalingStroke: o ?? g,
		className: M(y, s),
		hasA11yProp: b,
		attributes: d
	});
	return (0, _.createElement)(x, {
		ref: f,
		...S
	}, [...C.map(([e, t]) => (0, _.createElement)(e, t)), ...Array.isArray(c) ? c : [c]]);
});
// node_modules/.pnpm/lucide-react@1.69.0_@types+react@19.3.0_react@19.3.1/node_modules/lucide-react/dist/esm/createLucideIcon.mjs
function L(e, t = [], n = []) {
	let r = typeof e == "string" ? k(e, t, n) : e, i = (0, _.forwardRef)(({ className: e, ...t }, n) => (0, _.createElement)(re, {
		ref: n,
		icon: r,
		className: e,
		...t
	}));
	return r.name && (i.displayName = j(r.name)), i;
}
// node_modules/.pnpm/lucide-react@1.69.0_@types+react@19.3.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs
var ie = {
	name: "arrow-up-right",
	size: 24,
	node: [["path", {
		d: "M7 7h10v10",
		key: "1tivn9"
	}], ["path", {
		d: "M7 17 17 7",
		key: "1vkiza"
	}]]
};
ie.node;
var ae = L(ie), oe = {
	name: "book-user",
	size: 24,
	node: [
		["path", {
			d: "M15 13a3 3 0 1 0-6 0",
			key: "10j68g"
		}],
		["path", {
			d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
			key: "k3hazp"
		}],
		["circle", {
			cx: "12",
			cy: "8",
			r: "2",
			key: "1822b1"
		}]
	]
};
oe.node;
var se = L(oe), R = {
	name: "camera",
	size: 24,
	node: [["path", {
		d: "M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",
		key: "18u6gg"
	}], ["circle", {
		cx: "12",
		cy: "13",
		r: "3",
		key: "1vg3eu"
	}]]
};
R.node;
var ce = L(R), le = {
	name: "check",
	size: 24,
	node: [["path", {
		d: "M20 6 9 17l-5-5",
		key: "1gmf2c"
	}]]
};
le.node;
var ue = L(le), de = {
	name: "chevron-down",
	size: 24,
	node: [["path", {
		d: "m6 9 6 6 6-6",
		key: "qrunsl"
	}]]
};
de.node;
var z = L(de), fe = {
	name: "chevron-left",
	size: 24,
	node: [["path", {
		d: "m15 18-6-6 6-6",
		key: "1wnfg3"
	}]]
};
fe.node;
var pe = L(fe), me = {
	name: "chevron-right",
	size: 24,
	node: [["path", {
		d: "m9 18 6-6-6-6",
		key: "mthhwq"
	}]]
};
me.node;
var he = L(me), ge = {
	name: "circle-exclamation-point",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10",
			key: "1mglay"
		}],
		["line", {
			x1: "12",
			x2: "12",
			y1: "8",
			y2: "12",
			key: "1pkeuh"
		}],
		["line", {
			x1: "12",
			x2: "12.01",
			y1: "16",
			y2: "16",
			key: "4dfq90"
		}]
	],
	aliases: ["alert-circle", "circle-alert"]
};
ge.node;
var _e = L(ge), ve = {
	name: "clock",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}], ["path", {
		d: "M12 6v6l4 2",
		key: "mmk7yg"
	}]]
};
ve.node;
var ye = L(ve), be = {
	name: "copy",
	size: 24,
	node: [["rect", {
		width: "14",
		height: "14",
		x: "8",
		y: "8",
		rx: "2",
		ry: "2",
		key: "17jyea"
	}], ["path", {
		d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
		key: "zix9uf"
	}]]
};
be.node;
var xe = L(be), Se = {
	name: "credit-card",
	size: 24,
	node: [
		["rect", {
			width: "20",
			height: "14",
			x: "2",
			y: "5",
			rx: "2",
			key: "ynyp8z"
		}],
		["line", {
			x1: "2",
			x2: "22",
			y1: "10",
			y2: "10",
			key: "1b3vmo"
		}],
		["path", {
			d: "M6 14h2",
			key: "mk7k0u"
		}]
	]
};
Se.node;
var Ce = L(Se), B = {
	name: "delete",
	size: 24,
	node: [
		["path", {
			d: "M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z",
			key: "1yo7s0"
		}],
		["path", {
			d: "m12 9 6 6",
			key: "anjzzh"
		}],
		["path", {
			d: "m18 9-6 6",
			key: "1fp51s"
		}]
	]
};
B.node;
var we = L(B), V = {
	name: "eye-off",
	size: 24,
	node: [
		["path", {
			d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
			key: "ct8e1f"
		}],
		["path", {
			d: "M14.084 14.158a3 3 0 0 1-4.242-4.242",
			key: "151rxh"
		}],
		["path", {
			d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
			key: "13bj9a"
		}],
		["path", {
			d: "m2 2 20 20",
			key: "1ooewy"
		}]
	]
};
V.node;
var Te = L(V), Ee = {
	name: "eye",
	size: 24,
	node: [["path", {
		d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
		key: "1nclc0"
	}], ["circle", {
		cx: "12",
		cy: "12",
		r: "3",
		key: "1v7zrd"
	}]]
};
Ee.node;
var De = L(Ee), Oe = {
	name: "file-text",
	size: 24,
	node: [
		["path", {
			d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
			key: "1oefj6"
		}],
		["path", {
			d: "M14 2v5a1 1 0 0 0 1 1h5",
			key: "wfsgrz"
		}],
		["path", {
			d: "M10 9H8",
			key: "b1mrlr"
		}],
		["path", {
			d: "M16 13H8",
			key: "t4e002"
		}],
		["path", {
			d: "M16 17H8",
			key: "z1uh3a"
		}]
	]
};
Oe.node;
var ke = L(Oe), Ae = {
	name: "gift",
	size: 24,
	node: [
		["path", {
			d: "M12 7v14",
			key: "1akyts"
		}],
		["path", {
			d: "M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8",
			key: "1sqzm4"
		}],
		["path", {
			d: "M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5",
			key: "kc0143"
		}],
		["rect", {
			x: "3",
			y: "7",
			width: "18",
			height: "4",
			rx: "1",
			key: "1hberx"
		}]
	]
};
Ae.node;
var je = L(Ae), Me = {
	name: "id-card",
	size: 24,
	node: [
		["path", {
			d: "M13 19a4 4 0 00-8 0",
			key: "cugzd5"
		}],
		["path", {
			d: "M16 10h2",
			key: "8sgtl7"
		}],
		["path", {
			d: "M16 14h2",
			key: "epxaof"
		}],
		["circle", {
			cx: "9",
			cy: "12",
			r: "3",
			key: "u3jwor"
		}],
		["rect", {
			x: "2",
			y: "5",
			width: "20",
			height: "14",
			rx: "2",
			key: "qneu4z"
		}]
	]
};
Me.node;
var Ne = L(Me), Pe = {
	name: "info",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10",
			key: "1mglay"
		}],
		["path", {
			d: "M12 16v-4",
			key: "1dtifu"
		}],
		["path", {
			d: "M12 8h.01",
			key: "e9boi3"
		}]
	]
};
Pe.node;
var Fe = L(Pe), Ie = {
	name: "landmark",
	size: 24,
	node: [
		["path", {
			d: "M10 18v-7",
			key: "wt116b"
		}],
		["path", {
			d: "M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z",
			key: "yxxwt6"
		}],
		["path", {
			d: "M14 18v-7",
			key: "vav6t3"
		}],
		["path", {
			d: "M18 18v-7",
			key: "aexdmj"
		}],
		["path", {
			d: "M3 22h18",
			key: "8prr45"
		}],
		["path", {
			d: "M6 18v-7",
			key: "1ivflk"
		}]
	]
};
Ie.node;
var Le = L(Ie), Re = {
	name: "loader-circle",
	size: 24,
	node: [["path", {
		d: "M21 12a9 9 0 1 1-6.219-8.56",
		key: "13zald"
	}]],
	aliases: ["loader-2"]
};
Re.node;
var ze = L(Re), Be = {
	name: "lock",
	size: 24,
	node: [["rect", {
		width: "18",
		height: "11",
		x: "3",
		y: "11",
		rx: "2",
		ry: "2",
		key: "1w4ew1"
	}], ["path", {
		d: "M7 11V7a5 5 0 0 1 10 0v4",
		key: "fwvmzm"
	}]]
};
Be.node;
var Ve = L(Be), He = {
	name: "message-circle-question-mark",
	size: 24,
	node: [
		["path", {
			d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
			key: "1sd12s"
		}],
		["path", {
			d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",
			key: "1u773s"
		}],
		["path", {
			d: "M12 17h.01",
			key: "p32p05"
		}]
	],
	aliases: ["message-circle-question"]
};
He.node;
var Ue = L(He), We = {
	name: "plus",
	size: 24,
	node: [["path", {
		d: "M5 12h14",
		key: "1ays0h"
	}], ["path", {
		d: "M12 5v14",
		key: "s699le"
	}]]
};
We.node;
var Ge = L(We), Ke = {
	name: "rotate-ccw-clock",
	size: 24,
	node: [
		["path", {
			d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
			key: "1357e3"
		}],
		["path", {
			d: "M3 3v5h5",
			key: "1xhq8a"
		}],
		["path", {
			d: "M12 7v5l4 2",
			key: "1fdv2h"
		}]
	],
	aliases: ["history"]
};
Ke.node;
var qe = L(Ke), Je = {
	name: "scan-text",
	size: 24,
	node: [
		["path", {
			d: "M3 7V5a2 2 0 0 1 2-2h2",
			key: "aa7l1z"
		}],
		["path", {
			d: "M17 3h2a2 2 0 0 1 2 2v2",
			key: "4qcy5o"
		}],
		["path", {
			d: "M21 17v2a2 2 0 0 1-2 2h-2",
			key: "6vwrx8"
		}],
		["path", {
			d: "M7 21H5a2 2 0 0 1-2-2v-2",
			key: "ioqczr"
		}],
		["path", {
			d: "M7 8h8",
			key: "1jbsf9"
		}],
		["path", {
			d: "M7 12h10",
			key: "b7w52i"
		}],
		["path", {
			d: "M7 16h6",
			key: "1vyc9m"
		}]
	]
};
Je.node;
var Ye = L(Je), Xe = {
	name: "smartphone",
	size: 24,
	node: [["rect", {
		width: "14",
		height: "20",
		x: "5",
		y: "2",
		rx: "2",
		ry: "2",
		key: "1yt0o3"
	}], ["path", {
		d: "M12 18h.01",
		key: "mhygvu"
	}]]
};
Xe.node;
var Ze = L(Xe), Qe = {
	name: "sparkles",
	size: 24,
	node: [
		["path", {
			d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
			key: "1s2grr"
		}],
		["path", {
			d: "M20 2v4",
			key: "1rf3ol"
		}],
		["path", {
			d: "M22 4h-4",
			key: "gwowj6"
		}],
		["circle", {
			cx: "4",
			cy: "20",
			r: "2",
			key: "6kqj1y"
		}]
	],
	aliases: ["stars"]
};
Qe.node;
var $e = L(Qe), et = {
	name: "trash",
	size: 24,
	node: [
		["path", {
			d: "M10 11v6",
			key: "nco0om"
		}],
		["path", {
			d: "M14 11v6",
			key: "outv1u"
		}],
		["path", {
			d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",
			key: "miytrc"
		}],
		["path", {
			d: "M3 6h18",
			key: "d0wm0j"
		}],
		["path", {
			d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
			key: "e791ji"
		}]
	],
	aliases: ["trash-2"]
};
et.node;
var tt = L(et), nt = {
	name: "upload",
	size: 24,
	node: [
		["path", {
			d: "M12 3v12",
			key: "1x0j5s"
		}],
		["path", {
			d: "m17 8-5-5-5 5",
			key: "7q97r8"
		}],
		["path", {
			d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
			key: "ih7n3h"
		}]
	]
};
nt.node;
var rt = L(nt), it = {
	name: "user",
	size: 24,
	node: [["path", {
		d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",
		key: "975kel"
	}], ["circle", {
		cx: "12",
		cy: "7",
		r: "4",
		key: "17ys0d"
	}]]
};
it.node;
var at = L(it), ot = {
	name: "wallet",
	size: 24,
	node: [["path", {
		d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
		key: "18etb6"
	}], ["path", {
		d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",
		key: "xoc0q4"
	}]]
};
ot.node;
var st = L(ot), ct = {
	name: "x",
	size: 24,
	node: [["path", {
		d: "M18 6 6 18",
		key: "1bl5f8"
	}], ["path", {
		d: "m6 6 12 12",
		key: "d8bk6v"
	}]]
};
ct.node;
var lt = L(ct), ut = {
	name: "zap",
	size: 24,
	node: [["path", {
		d: "M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z",
		key: "1v7up4"
	}]]
};
ut.node;
var dt = L(ut);
// node_modules/.pnpm/@floating-ui+utils@0.2.12/node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function ft() {
	return typeof window < "u";
}
function pt(e) {
	return gt(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function mt(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function ht(e) {
	return ((gt(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function gt(e) {
	return ft() ? e instanceof Node || e instanceof mt(e).Node : !1;
}
function _t(e) {
	return ft() ? e instanceof Element || e instanceof mt(e).Element : !1;
}
function vt(e) {
	return ft() ? e instanceof HTMLElement || e instanceof mt(e).HTMLElement : !1;
}
function yt(e) {
	return !ft() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof mt(e).ShadowRoot;
}
function bt(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = U(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function H(e) {
	return /^(table|td|th)$/.test(pt(e));
}
function xt(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var St = /transform|translate|scale|rotate|perspective|filter/, Ct = /paint|layout|strict|content/, wt = (e) => !!e && e !== "none", Tt;
function Et(e) {
	let t = _t(e) ? U(e) : e;
	return wt(t.transform) || wt(t.translate) || wt(t.scale) || wt(t.rotate) || wt(t.perspective) || !Ot() && (wt(t.backdropFilter) || wt(t.filter)) || St.test(t.willChange || "") || Ct.test(t.contain || "");
}
function Dt(e) {
	let t = jt(e);
	for (; vt(t) && !kt(t);) {
		if (Et(t)) return t;
		if (xt(t)) return null;
		t = jt(t);
	}
	return null;
}
function Ot() {
	return Tt ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none"), Tt;
}
function kt(e) {
	return /^(html|body|#document)$/.test(pt(e));
}
function U(e) {
	return mt(e).getComputedStyle(e);
}
function At(e) {
	return _t(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function jt(e) {
	if (pt(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || yt(e) && e.host || ht(e);
	return yt(t) ? t.host : t;
}
function Mt(e) {
	let t = jt(e);
	return kt(t) ? (e.ownerDocument || e).body : vt(t) && bt(t) ? t : Mt(t);
}
function Nt(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = Mt(e), i = r === e.ownerDocument?.body, a = mt(r);
	if (i) {
		let e = Pt(a);
		return t.concat(a, a.visualViewport || [], bt(r) ? r : [], e && n ? Nt(e) : []);
	}
	return t.concat(r, Nt(r, [], n));
}
function Pt(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/safeReact.mjs
var Ft = { ..._ }, It = {};
function Lt(e, t) {
	let n = _.useRef(It);
	return n.current === It && (n.current = e(t)), n;
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useStableCallback.mjs
var Rt = Ft.useInsertionEffect, zt = Rt && Rt !== Ft.useLayoutEffect ? Rt : (e) => e();
function W(e) {
	let t = Lt(Bt).current;
	return t.next = e, zt(t.effect), t.trampoline;
}
function Bt() {
	let e = {
		next: void 0,
		callback: Vt,
		trampoline: (...t) => e.callback?.(...t),
		effect: () => {
			e.callback = e.next;
		}
	};
	return e;
}
function Vt() {}
var G = typeof document < "u" ? _.useLayoutEffect : () => {};
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/mergeObjects.mjs
function Ht(e, t) {
	if (e && !t) return e;
	if (!e && t) return t;
	if (e || t) return {
		...e,
		...t
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/merge-props/mergeProps.mjs
var Ut = {};
function Wt(e, t, n, r, i) {
	if (!n && !r && !i && !e) return Kt(t);
	let a = Kt(e);
	return t && (a = qt(a, t)), n && (a = qt(a, n)), r && (a = qt(a, r)), i && (a = qt(a, i)), a;
}
function Gt(e) {
	if (e.length === 0) return Ut;
	if (e.length === 1) return Kt(e[0]);
	let t = Kt(e[0]);
	for (let n = 1; n < e.length; n += 1) t = qt(t, e[n]);
	return t;
}
function Kt(e) {
	return Zt(e) ? { ...e(Ut) } : Jt(e);
}
function qt(e, t) {
	return Zt(t) ? t(e) : Yt(e, t);
}
function Jt(e) {
	let t = { ...e };
	for (let e in t) {
		let n = t[e];
		Xt(e, n) && (t[e] = $t(n));
	}
	return t;
}
function Yt(e, t) {
	if (!t) return e;
	for (let n in t) {
		let r = t[n];
		switch (n) {
			case "style":
				e[n] = Ht(e.style, r);
				break;
			case "className":
				e[n] = tn(e.className, r);
				break;
			default: e[n] = Xt(n, r) ? Qt(e[n], r) : r;
		}
	}
	return e;
}
function Xt(e, t) {
	let n = e.charCodeAt(0), r = e.charCodeAt(1), i = e.charCodeAt(2);
	return n === 111 && r === 110 && i >= 65 && i <= 90 && (typeof t == "function" || t === void 0);
}
function Zt(e) {
	return typeof e == "function";
}
function Qt(e, t) {
	return t ? e ? (...n) => {
		let r = n[0];
		if (nn(r)) {
			let i = r;
			en(i);
			let a = t(...n);
			return i.baseUIHandlerPrevented || e?.(...n), a;
		}
		let i = t(...n);
		return e?.(...n), i;
	} : $t(t) : e;
}
function $t(e) {
	return e && ((...t) => {
		let n = t[0];
		return nn(n) && en(n), e(...t);
	});
}
function en(e) {
	return e.preventBaseUIHandler = () => {
		e.baseUIHandlerPrevented = !0;
	}, e;
}
function tn(e, t) {
	return t ? e ? t + " " + e : t : e;
}
function nn(e) {
	return typeof e == "object" && !!e && "nativeEvent" in e;
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/formatErrorMessage.mjs
function rn(e, t) {
	return function(n, ...r) {
		let i = new URL(e);
		return i.searchParams.set("code", n.toString()), r.forEach((e) => i.searchParams.append("args[]", e)), `${t} error #${n}; visit ${i} for the full message.`;
	};
}
var an = rn("https://base-ui.com/production-error", "Base UI"), on = /*#__PURE__*/ _.createContext(void 0);
function sn(e = !1) {
	let t = _.useContext(on);
	if (t === void 0 && !e) throw Error(an(16));
	return t;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/useFocusableWhenDisabled.mjs
function cn(e) {
	let { focusableWhenDisabled: t, disabled: n, composite: r = !1, tabIndex: i = 0, isNativeButton: a } = e, o = r && t !== !1, s = r && t === !1;
	return { props: _.useMemo(() => {
		let e = { onKeyDown(e) {
			n && t && e.key !== "Tab" && e.preventDefault();
		} };
		return r || (e.tabIndex = i, !a && n && (e.tabIndex = t ? i : -1)), (a && (t || o) || !a && n) && (e["aria-disabled"] = n), a && (!t || s) && (e.disabled = n), e;
	}, [
		r,
		n,
		t,
		o,
		s,
		a,
		i
	]) };
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/owner.mjs
function ln(e) {
	return e?.ownerDocument || document;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/dispatchClickWithModifiers.mjs
function un(e, t, { detail: n = 0, pointerType: r = "" } = {}) {
	e.dispatchEvent(new (mt(e)).PointerEvent("click", {
		bubbles: !0,
		cancelable: !0,
		composed: !0,
		detail: n,
		pointerType: r,
		shiftKey: t.shiftKey,
		ctrlKey: t.ctrlKey,
		altKey: t.altKey,
		metaKey: t.metaKey
	}));
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/use-button/useButton.mjs
function dn(e = {}) {
	let { disabled: t = !1, focusableWhenDisabled: n, tabIndex: r = 0, native: i = !0, composite: a } = e, o = _.useRef(null), s = sn(!0), c = a ?? s !== void 0, { props: l } = cn({
		focusableWhenDisabled: n,
		disabled: t,
		composite: c,
		tabIndex: r,
		isNativeButton: i
	}), u = _.useCallback(() => {
		let e = o.current;
		K(e) && c && t && l.disabled === void 0 && e.disabled && (e.disabled = !1);
	}, [
		t,
		l.disabled,
		c
	]);
	return G(u, [u]), {
		getButtonProps: _.useCallback((e = {}) => {
			let { onClick: n, onMouseDown: r, onKeyUp: a, onKeyDown: o, onPointerDown: s, ...u } = e;
			return Wt({
				onClick(e) {
					t ? e.preventDefault() : n?.(e);
				},
				onMouseDown(e) {
					t || r?.(e);
				},
				onKeyDown(e) {
					if (t || (en(e), o?.(e), e.baseUIHandlerPrevented)) return;
					let n = e.target === e.currentTarget, r = e.currentTarget, a = K(r), s = !i && fn(r), l = n && (i ? a : !s), u = e.key === "Enter", d = e.key === " ", f = r.getAttribute("role"), p = f?.startsWith("menuitem") || f === "option" || f === "gridcell";
					if (n && c && d) {
						if (e.defaultPrevented && p) return;
						e.preventDefault(), (!i || a) && (e.preventBaseUIHandler(), un(r, e));
					} else !l || i || !d && !u ? n && s && d && e.preventDefault() : e.defaultPrevented || (e.preventDefault(), u && (e.preventBaseUIHandler(), un(r, e)));
				},
				onKeyUp(e) {
					t || (en(e), a?.(e), e.target === e.currentTarget && i && c && K(e.currentTarget) && e.key === " " ? e.preventDefault() : e.baseUIHandlerPrevented || e.target !== e.currentTarget || i || c || e.defaultPrevented || e.key !== " " || (e.preventBaseUIHandler(), un(e.currentTarget, e)));
				},
				onPointerDown(e) {
					t ? e.preventDefault() : s?.(e);
				}
			}, i ? { type: "button" } : { role: "button" }, l, u);
		}, [
			t,
			l,
			c,
			i
		]),
		buttonRef: W((e) => {
			o.current = e, u();
		})
	};
}
function K(e) {
	return vt(e) && e.tagName === "BUTTON";
}
function fn(e) {
	return vt(e) && e.tagName === "A" && !!e.href;
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useMergedRefs.mjs
function pn(e, t, n, r) {
	let i = Lt(hn).current;
	return gn(i, e, t, n, r) && vn(i, [
		e,
		t,
		n,
		r
	]), i.callback;
}
function mn(e) {
	let t = Lt(hn).current;
	return _n(t, e) && vn(t, e), t.callback;
}
function hn() {
	return {
		callback: null,
		cleanup: null,
		refs: []
	};
}
function gn(e, t, n, r, i) {
	return e.refs[0] !== t || e.refs[1] !== n || e.refs[2] !== r || e.refs[3] !== i;
}
function _n(e, t) {
	return e.refs.length !== t.length || e.refs.some((e, n) => e !== t[n]);
}
function vn(e, t) {
	e.refs = t, e.callback = t.every((e) => e == null) ? null : (n) => {
		if (e.cleanup &&= (e.cleanup(), null), n != null) {
			let r = Array(t.length).fill(null);
			for (let e = 0; e < t.length; e += 1) {
				let i = t[e];
				if (i != null) switch (typeof i) {
					case "function": {
						let t = i(n);
						typeof t == "function" && (r[e] = t);
						break;
					}
					case "object": i.current = n;
				}
			}
			e.cleanup = () => {
				for (let e = 0; e < t.length; e += 1) {
					let n = t[e];
					if (n != null) switch (typeof n) {
						case "function": {
							let t = r[e];
							typeof t == "function" ? t() : n(null);
							break;
						}
						case "object": n.current = null;
					}
				}
			};
		}
	};
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/reactVersion.mjs
var yn = 19;
function q(e) {
	return yn >= e;
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/getReactElementRef.mjs
function bn(e) {
	if (!/*#__PURE__*/ _.isValidElement(e)) return null;
	let t = e, n = t.props;
	return (q(19) ? n?.ref : t.ref) ?? null;
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/empty.mjs
function xn() {}
var Sn = Object.freeze([]), Cn = Object.freeze({});
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/getStateAttributesProps.mjs
function wn(e, t) {
	let n = {};
	for (let r in e) {
		let i = e[r];
		if (t?.hasOwnProperty(r)) {
			let e = t[r](i);
			e != null && Object.assign(n, e);
		} else i === !0 ? n[`data-${r.toLowerCase()}`] = "" : i && (n[`data-${r.toLowerCase()}`] = i.toString());
	}
	return n;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/resolveClassName.mjs
function Tn(e, t) {
	return typeof e == "function" ? e(t) : e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/resolveStyle.mjs
function En(e, t) {
	return typeof e == "function" ? e(t) : e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/useRenderElement.mjs
function Dn(e, t, n = {}) {
	let r = t.render;
	n.enabled !== !1 && (r = jn(r));
	let i = On(t, n, r);
	if (n.enabled === !1) return null;
	let a = n.state ?? Cn;
	return Mn(e, r, i, a);
}
function On(e, t, n) {
	let { className: r, style: i } = e, { state: a = Cn, ref: o, props: s, stateAttributesMapping: c, enabled: l = !0 } = t, u = l ? Tn(r, a) : void 0, d = l ? En(i, a) : void 0, f = l ? wn(a, c) : Cn, p = l && s ? kn(s) : void 0, m = l ? Ht(f, p) ?? {} : Cn;
	return typeof document < "u" && (l ? m.ref = Array.isArray(o) ? mn([
		m.ref,
		bn(n),
		...o
	]) : pn(m.ref, bn(n), o) : pn(null, null)), l ? (u !== void 0 && (m.className = tn(m.className, u)), d !== void 0 && (m.style = Ht(m.style, d)), m) : Cn;
}
function kn(e) {
	return Array.isArray(e) ? Gt(e) : Wt(void 0, e);
}
var An = Symbol.for("react.lazy");
function jn(e) {
	if (e?.$$typeof !== An) return e;
	let t = _.Children.toArray(e)[0];
	return /*#__PURE__*/ _.isValidElement(t) ? t : e;
}
function Mn(e, t, n, r) {
	if (t) {
		if (typeof t == "function") return t(n, r);
		let e = Wt(n, t.props);
		return e.ref = n.ref, /*#__PURE__*/ _.cloneElement(t, e);
	}
	return Nn(e, n);
}
function Nn(e, t) {
	return e === "button" ? /*#__PURE__*/ (0, _.createElement)("button", {
		type: "button",
		...t,
		key: t.key
	}) : e === "img" ? /*#__PURE__*/ (0, _.createElement)("img", {
		alt: "",
		...t,
		key: t.key
	}) : /*#__PURE__*/ _.createElement(e, t);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/button/Button.mjs
var Pn = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { render: n, className: r, disabled: i = !1, focusableWhenDisabled: a = !1, nativeButton: o = !0, style: s, ...c } = e, { getButtonProps: l, buttonRef: u } = dn({
		disabled: i,
		focusableWhenDisabled: a,
		native: o
	});
	return Dn("button", e, {
		state: { disabled: i },
		ref: [t, u],
		props: [c, l]
	});
});
// node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function Fn(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = Fn(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function In() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = Fn(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/.pnpm/class-variance-authority@0.7.1/node_modules/class-variance-authority/dist/index.mjs
var Ln = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Rn = In, J = (e, t) => (n) => {
	if (t?.variants == null) return Rn(e, n?.class, n?.className);
	let { variants: r, defaultVariants: i } = t, a = Object.keys(r).map((e) => {
		let t = n?.[e], a = i?.[e];
		if (t === null) return null;
		let o = Ln(t) || Ln(a);
		return r[e][o];
	}), o = n && Object.entries(n).reduce((e, t) => {
		let [n, r] = t;
		return r === void 0 || (e[n] = r), e;
	}, {});
	return Rn(e, a, t?.compoundVariants?.reduce((e, t) => {
		let { class: n, className: r, ...a } = t;
		return Object.entries(a).every((e) => {
			let [t, n] = e;
			return Array.isArray(n) ? n.includes({
				...i,
				...o
			}[t]) : {
				...i,
				...o
			}[t] === n;
		}) ? [
			...e,
			n,
			r
		] : e;
	}, []), n?.class, n?.className);
}, zn = 48, Bn = (e, t = 0) => {
	let n = new Int32Array(e.length);
	for (let r = 0; r < e.length; r++) n[r] = e.charCodeAt(r) - zn - t;
	return n;
}, Vn = (e) => {
	let t = new Int32Array(e.length + 1);
	for (let n = 0; n < e.length; n++) t[n + 1] = t[n] + e[n];
	return t;
}, Hn = (e) => {
	let t = new Int32Array(e.length), n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e.charCodeAt(r) - zn;
		n += i >>> 1 ^ -(i & 1), t[r] = n;
	}
	return t;
}, Un = 384, Wn = [], Gn = Vn(Bn("E0500002005282000000002000150000020021820000011200000003022202000300004200120000200420001200021200301200010400162000010000220021010:2192001200220012000220012000200200200400010200040000000000400200108200110100000022010313000162002000020020012020080213000228200000000082000000000120002000120020020040101020300130001001010")), Kn = Vn(Bn(":11111111211111119311546544411119731869:671397415686432441111111111161114151214313433415:78311132233313187211117221449443411141111151152226611131111112212518142224214215421421542142424242516171151615616347111111111197911327451111111111111111111113134714133513411111311111111111111111111112444411111342312715245411117:3")), qn = "@containerabcdefghinlmoprstunderlineviawzccentlignnimatespectuto-colsrowsaglorightnessckdrop-sisbcontrastfiltergrayscalehue-rotateinvertopacityslurrightnessaturateepia-coniclinearpositionradialsizeockurrderttom-belrstxyespacing-xyaretoursorlnt-umnsendspantartainentrasteividerop-shadowurationcorationlay-xyasendillexontromlter-featuresstretchapr-xyayscaleidow-colsrowsue-rotatedentlinesetvert-beringsxyeshadoweiadingftnest-clamp-imageabein-lrstxyskx--b-coniclpositionrsizet-x-y-fromto-fromto-inearfromto-fromto-adialfromto-fromtofromtofromtofromtoblockhinlinew-screenesblockhinlinewbjectpacityrutlinederigin-offsetbelrstxyesrspective-originaceholderioghtng-offsettateundedw-xyz-belrstlreseslr-endspantartaturatecepiahizekewpace-taleroll-xyz-barmpbelrstxyesbelrstxyes-thumbrackadowrink-xyxyartrokeabextora-shadowpckingnsformitionlate-xyz-offsetill-changeoom", Jn = (() => {
	let e = Gn.length - 1, t = new Int32Array(e);
	for (let n = e - 1; n >= 0; n--) {
		let e = 1, r = n + 1;
		for (let i = Gn[n]; i < Gn[n + 1]; i++) e += t[r], r += t[r];
		t[n] = e;
	}
	let n = new Int32Array(Gn[e]), r = 0;
	for (let i = 0; i < e; i++) {
		let e = i + 1;
		for (let a = Gn[i]; a < Gn[i + 1]; a++) n[r++] = e, e += t[e];
	}
	return n;
})(), Yn = Bn("02000000000000900<=0?000B000F00F00ŏI0J0LNPRTVX0000]_a00000000000000000000000rst0000000zŏ00000000000ŏ0000000ŏ00000000000000000000000000000000000000000000000000000000000000Ë000000000000000000000Þ000000000000000000ð0000000ø0ùúûüýþÿĀāĂăĄąĆ000000000000000000000000000000000000000000ħ0ĨĪ00000000000000000000ļĽ00000Ŭ000000", 1), Xn = Vn(Bn("123333359346463635126536711576")), Zn = Bn("93203242332583253248325D>E?F@03263243255B:032523853:0325B:8GA032542H<C=12727B:0328432553;D>E?3257D>032585:0325B:;0328B:032"), Qn = Bn("012113445661666666789111:5;;;;;;;;444;;;:62999<1161=62>>?61:21@ABCD4446996:64E:::;:?::64:F114GHHIHHHHIHH1HH1HH1HHHHHH::EEJ4444::EE4444441691;644444114244444:;K6666555555555555555999666664444444444444444444444226?6:66644L9M?D:111::::6DE199"), $n = Hn("020200202020020020020020020020200200200200200200200002020202001003040106000200200200200200200200200200200200200200200200200200200200200200200200200200200200020020020020020020002020200202002002002002002002002002002020002002020020200220200200200200200200200200200200020020020000200020002000200200200020020020002000200200200020020202002020202000200200020022000200200020020002002000200220002002000200W0Z00020020002002020002002000200g0j0002002000200200020020002002000200200020020002000200002000002002002002002000200020000200002002002002002002002020020020200200200200200200200200202020020020020020020020020002002002020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020002002002002002002000200200200200200200200200200020202020002000200020002002002002000020200200"), er = (() => {
	let e = (/* @__PURE__ */ new Int32Array(319)).fill(-1), t = Hn("02422242:222222242224222242442222222422222244442242226224222426222422442462222422622222222626222462242622422622422424242422222222422222222242422222222222222222622442224222222222222224424442262222222222222222222226224222424242422224422422422222"), n = Hn("02222222222222222222202222222222222222222222221422222222222222222222222222222222222Y\\222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222221422222222222222222222222222222222222222Ŀł222222222222222222");
	for (let r = 0; r < t.length; r++) e[t[r]] = n[r];
	return e;
})(), tr = "container |break-after- all auto avoid avoid-page column left page right|break-before- all auto avoid avoid-page column left page right|break-inside-a uto void void-column void-page|box-decoration- clone slice|box- border content| contents flow-root hidden table table-caption table-cell table-column table-column-group table-footer-group table-header-group table-row table-row-group| not-sr-only sr-only|float- end left none right start|clear- both end left none right start|isolat e ion-auto|overflow- auto clip hidden scroll visible|overflow-x- auto clip hidden scroll visible|overflow-y- auto clip hidden scroll visible|overscroll- auto contain none|overscroll-x- auto contain none|overscroll-y- auto contain none| absolute fixed relative static sticky| collapse invisible visible|justify- around baseline between center center-safe end end-safe evenly normal start stretch|justify-items- center center-safe end end-safe normal start stretch|justify-self- auto center center-safe end end-safe start stretch|items- baseline baseline-last center center-safe end end-safe start stretch|self- auto baseline baseline-last center center-safe end end-safe start stretch|place-content- around baseline between center center-safe end end-safe evenly start stretch|place-items- baseline center center-safe end end-safe start stretch|place-self- auto center center-safe end end-safe start stretch| antialiased subpixel-antialiased| italic not-italic|normal-nums |ordinal |slashed-zero | lining-nums oldstyle-nums| proportional-nums tabular-nums| diagonal-fractions stacked-fractions| no-underline overline| capitalize lowercase normal-case uppercase|truncate |whitespace- break-spaces normal nowrap pre pre-line pre-wrap|break- all keep normal words|wrap- anywhere break-word normal|hyphens- auto manual none|mix-blend- color color-burn color-dodge darken difference exclusion hard-light hue lighten luminosity multiply normal overlay plus-darker plus-lighter saturation screen soft-light|table- auto fixed|caption- bottom top|backface- hidden visible|appearance- auto none|scheme- dark light light-dark normal only-dark only-light|field-sizing- content fixed|pointer-events- auto none|resize  -none -x -y|snap- align-none center end start|snap- always normal|snap- both none x y|snap- mandatory proximity|touch- auto manipulation none|touch-pan- left right x|touch-pan- down up y|touch-pinch-zoom |select- all auto none text|forced-color-adjust- auto none| normal size| baseline bottom middle sub super text-bottom text-top top| bounce none ping pulse spin| auto square video| auto fr max min px|none | auto full px| fixed local scroll|clip- border content padding text|origin- border content padding| bottom bottom-left bottom-right center left left-bottom left-top right right-bottom right-top top top-left top-right| no-repeat repeat repeat-round repeat-space repeat-x repeat-y| auto contain cover|blend- color color-burn color-dodge darken difference exclusion hard-light hue lighten luminosity multiply normal overlay saturation screen soft-light|to- b bl br l r t tl tr| auto dvh fit full lh lvh max min px screen svh| dashed dotted double hidden none solid| collapse separate|px |auto |full | content none strict| inline-size size|layout |paint |style | around baseline between center center-safe end end-safe evenly normal start stretch| alias all-scroll auto cell col-resize context-menu copy crosshair default e-resize ew-resize grab grabbing help move n-resize ne-resize nesw-resize no-drop none not-allowed ns-resize nw-resize nwse-resize pointer progress row-resize s-resize se-resize sw-resize text vertical-text w-resize wait zoom-in zoom-out| dashed dotted double solid wavy| auto from-font|reverse |initial | in in-out initial linear out| col col-reverse row row-reverse| nowrap wrap wrap-reverse| auto initial none| black bold extrabold extralight light medium normal semibold thin| condensed expanded extra-condensed extra-expanded normal semi-condensed semi-expanded ultra-condensed ultra-expanded|flow- col col-dense dense row row-dense| none subgrid| auto dvh dvw fit full lh lvh lvw max min px screen svh svw| block flex grid table| auto dvw fit full lvw max min px screen svw| loose none normal px relaxed snug tight|through |item | inside outside| decimal disc none| auto px| clip-border clip-content clip-fill clip-padding clip-stroke clip-view no-clip| add exclude intersect subtract| alpha luminance match|origin- border content fill padding stroke view|type- alpha luminance| circle ellipse| closest-corner closest-side farthest-corner farthest-side|at- bottom bottom-left bottom-right center left left-bottom left-top right right-bottom right-top top top-left top-right| dvh fit full lh lvh max min none px screen svh| auto dvh dvw fit full lh lvh lvw max min none px screen svh svw| dvw fit full lvw max min none px screen svw| auto dvh dvw fit full lvh lvw max min none prose px svh svw| auto dvh dvw fit full lvh lvw max min none px screen svh svw| contain cover fill none scale-down| first last none| distant dramatic midrange near none normal|inset | full none|3d | auto smooth|gutter- auto both stable| auto none thin| inner none| auto dvh dvw fit full lvh lvw max min px svh svw|base | center end justify left right start| clip ellipsis| balance nowrap pretty wrap| normal tight tighter wide wider widest| cpu gpu none| 3d flat| all colors none opacity shadow transform| discrete normal| full px| auto dvh dvw fit full lvh lvw max min px screen svh svw| auto contents scroll transform".split("|").map((e) => {
	let t = e.split(" "), n = t.shift();
	for (let e = 0; e < t.length; e++) t[e] = n + t[e];
	return t;
}), nr = Hn("0000000000000000000000000000000000000000000000000000000000000262242:6@200000006:240B428:4422400002046044222426220026642642462026224222824220022400000000\\00N222422242222222224062242222222422226264222422222222222222442804222422222222222222222222220<4<0204260002444020204224422"), rr = Hn("ɠ222222222222222222222222222222222222222222222222222222222222˕4222226>6ʰ22ʷʺʷʺʷ42ʴ2ʓ22>621422ɶ222ɹɼɷɺɷɺ22ɱ42222ɨ2ɧ26622ɘɓ244ƸƵ222]d24242ǖǓƚÄȫ2263ȨȥȨ2222222ǣ222222222222222222ǂƽ2ƾƵ2222222422222ƜƑ22222222222222222222144Ŧţ22Ţş222222222222222222222ĸ2ı68ĦģĦɡŰ4Ġ«®ĝ822ĔđĔ2ē2222622"), ir = Hn("02222222222222222222222222222222222222222222222222222222222222222202021422222222CF2200GJ021042222WZ222IL0ad2c10h2222U00X202[^2w0000120zy|}22:22z22222222222G000qOVI00000{2<40000@00000G¦§000ª00000000000000021K¬«00®000000000000000000000222HGH_1¸222½2¾2222ÇÊ000­°2±"), ar = /* @__PURE__ */ new Int32Array(987), or = /* @__PURE__ */ new Int32Array(987), sr = /* @__PURE__ */ new Int32Array(987), cr = "", lr = /* @__PURE__ */ new Int32Array(1022);
{
	let e = /* @__PURE__ */ new Map(), t = 0, n = 0;
	for (let r = 0; r < nr.length; r++) for (let i of tr[ir[r]]) {
		let a = e.get(i);
		a === void 0 && (a = t++, e.set(i, a), lr[a * 2] = cr.length, lr[a * 2 + 1] = i.length, cr += i), ar[n] = nr[r], or[n] = rr[r], sr[n] = a, n++;
	}
}
var ur = Hn("0b2N:222@R>F@286¦2@H2D266226FB22B2>BD\\6N22222Z222D222p"), dr = Vn(Bn("1::24444432:442:44:44>222222:44:4421322511111311111114")), fr = Hn("24A;33N=C@H4A;33N=C@<27;83:;8393NQ:3NQʰ222ˉºŴŽ2R2=18cƴÅŇ=cĞÛC1ƈǝȈ:ħ25=11D3A@4=<1;1DEr25;11B3?<6;:371BCn9@7=<8192>2E121@9@EHE@9>2T25511<398454131<=V25511<398454131<=ƧNž2Đå242L222290000f22500ɛ000ǘ222"), pr = Bn("ĳ"), mr = Bn(""), hr = Bn("1"), gr = {
	GROUP_COUNT: Un,
	customValidatorNames: Wn,
	edgeStart: Gn,
	labelStart: Kn,
	labelText: qn,
	edgeTarget: Jn,
	nodeGroup: Yn,
	nodeVlist: er,
	vlistPat: Xn,
	vlistOps: Zn,
	vlistRef: Qn,
	vlistGroup: $n,
	litAnchor: ar,
	litGroup: or,
	litPool: sr,
	poolOffsets: lr,
	poolText: cr,
	adjGid: ur,
	adjStart: dr,
	adjTgt: fr,
	patGid: pr,
	patTgt: mr,
	postfixLookupGroups: hr,
	orderSensitiveModifiers: "* ** after backdrop before details-content file first-letter first-line marker placeholder selection"
}, _r = "line" in /* @__PURE__ */ Error(), vr = -1, yr = -1, br = (e, t, n) => {
	let r = 2166136261;
	for (let i = t; i < n; i++) r = Math.imul(r ^ e.charCodeAt(i), 16777619);
	return r;
}, xr = (e, t, n) => {
	let r = n - t, i = Math.imul(r, 2654435761) ^ e.charCodeAt(t);
	if (r > 3) {
		let a = r >> 2, o = r >> 1;
		i = Math.imul(i ^ e.charCodeAt(t + 1) << 8 ^ e.charCodeAt(t + 2) << 16 ^ e.charCodeAt(t + a), 2246822507), i = Math.imul(i ^ e.charCodeAt(t + o) << 8 ^ e.charCodeAt(t + o + a) << 16 ^ e.charCodeAt(n - 3), 3266489909), i ^= e.charCodeAt(n - 2) << 8 ^ e.charCodeAt(n - 1) << 16;
		for (let r = t + 3, a = n - 4; r < t + 8 && r < a; r++, a--) i = Math.imul(i ^ e.charCodeAt(r) ^ e.charCodeAt(a) << 8, 16777619);
	}
	return i ^ i >>> 15;
}, Sr = (e, t, n = {}) => {
	let { GROUP_COUNT: r, edgeStart: i, labelStart: a, labelText: o, edgeTarget: s, nodeGroup: c, nodeVlist: l, vlistPat: u, vlistOps: d, vlistRef: f, vlistGroup: p, litAnchor: m, litGroup: h, litPool: g, poolOffsets: _, poolText: v, adjGid: y, adjStart: b, adjTgt: x, patGid: S, patTgt: C, postfixLookupGroups: w, customValidatorNames: T, orderSensitiveModifiers: E } = e, D = new Int32Array(r).fill(-1);
	for (let e = 0; e < y.length; e++) D[y[e]] = e;
	let O = 0;
	for (let e = 0; e + 1 < b.length; e++) {
		let t = b[e + 1] - b[e];
		t > O && (O = t);
	}
	let k = 32;
	for (; k < 2 * (1 + O + S.length);) k <<= 1;
	let A = new Int32Array(f.length + 1);
	for (let e = 0; e < f.length; e++) A[e + 1] = A[e] + u[f[e] + 1] - u[f[e]];
	let j = new Uint8Array(r);
	for (let e = 0; e < w.length; e++) j[w[e]] = 1;
	let M = i.length - 1, N = new Uint8Array(M), P = 0, F = !0;
	for (let e = 0; e < m.length; e++) {
		N[m[e]] = 1;
		let t = _[g[e] * 2 + 1];
		t > P && (P = t);
		let n = v.charCodeAt(_[g[e] * 2]);
		(n === 91 || n === 40) && (F = !1);
	}
	let ee = 1;
	for (; ee < m.length * 2;) ee <<= 1;
	let te = new Int32Array(ee).fill(-1);
	for (let e = 0; e < m.length; e++) {
		let t = _[g[e] * 2], n = (br(v, t, t + _[g[e] * 2 + 1]) ^ Math.imul(m[e], 2654435761) | 0) & ee - 1;
		for (; te[n] !== -1;) n = n + 1 & ee - 1;
		te[n] = e;
	}
	let ne = (e, t, n, r) => {
		let i = (br(t, n, r) ^ Math.imul(e, 2654435761) | 0) & ee - 1, a = r - n;
		for (;;) {
			let r = te[i];
			if (r === -1) return -1;
			if (m[r] === e && _[g[r] * 2 + 1] === a) {
				let e = _[g[r] * 2], i = !0;
				for (let r = 0; r < a; r++) if (v.charCodeAt(e + r) !== t.charCodeAt(n + r)) {
					i = !1;
					break;
				}
				if (i) return h[r];
			}
			i = i + 1 & ee - 1;
		}
	}, I = n.cacheSize ?? 8192, re = n.prefix ?? e.prefix ?? "", L = re === "" ? "" : re + ":", ie = L.length, ae = (T ?? []).map((e) => {
		let n = t && t[e];
		if (!n) throw Error("cn: missing validator " + e);
		return n;
	}), oe = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, se = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, R = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, ce = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, le = 0, ue = -1, de = -1, z = -1, fe = -1, pe = (e) => e >= 97 && e <= 122 || e >= 65 && e <= 90 || e >= 48 && e <= 57 || e === 95, me = (e) => /\s/.test(String.fromCharCode(e)), he = (e, t, n) => {
		if (le = 0, ue = -1, n - t < 3) return;
		let r = e.charCodeAt(t), i = e.charCodeAt(n - 1);
		if (r === 91 && i === 93) le = 1;
		else if (r === 40 && i === 41) le = 2;
		else return;
		z = t + 1, fe = n - 1;
		let a = t + 1;
		if (pe(e.charCodeAt(a))) {
			for (a++; a < n - 1;) {
				let t = e.charCodeAt(a);
				if (!pe(t) && t !== 45) break;
				a++;
			}
			a < n - 2 && e.charCodeAt(a) === 58 && (ue = t + 1, de = a, z = a + 1);
		}
	}, ge = (e, t, n, r) => {
		if (n - t !== r.length) return !1;
		for (let n = 0; n < r.length; n++) if (e.charCodeAt(t + n) !== r.charCodeAt(n)) return !1;
		return !0;
	}, _e = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, ve = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, ye = (e) => !!e && !Number.isNaN(Number(e)), be = (e, t, n) => {
		if (n - t < 11 || !ge(e, t, t + 10, "@container")) return !1;
		if (e.charCodeAt(t + 10) === 47) return n - t >= 12;
		let r = e.charCodeAt(t + 11);
		return r === 115 && n - t >= 17 && ge(e, t + 10, t + 16, "-size/") || r === 110 && n - t >= 19 && ge(e, t + 10, t + 18, "-normal/");
	}, xe = [
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		2,
		2,
		2,
		2,
		2,
		2,
		2
	], Se = "length|number|number weight|family-name|position percentage|length size bg-size|image url|shadow|length|family-name|position percentage|length size bg-size|image url|shadow|number weight".split("|").map((e) => e.split(" ")), Ce = [
		2,
		3,
		1,
		0,
		0,
		0,
		4,
		5,
		0,
		0,
		0,
		0,
		0,
		1,
		1
	], B = (e, t, n, r) => {
		if (e >= 10) {
			if (e >= 25) return ae[e - 25](t.slice(n, r));
			let i = e - 10;
			if (le !== xe[i]) return !1;
			if (ue >= 0) {
				for (let e of Se[i]) if (ge(t, ue, de, e)) return !0;
				return !1;
			}
			switch (Ce[i]) {
				case 0: return !1;
				case 1: return !0;
				case 2: {
					let e = t.slice(z, fe);
					return oe.test(e) && !se.test(e);
				}
				case 3: return ye(t.slice(z, fe));
				case 4: return ce.test(t.slice(z, fe));
				default: return R.test(t.slice(z, fe));
			}
		}
		switch (e) {
			case 0: return !0;
			case 1: return le === 0;
			case 2: return le === 1;
			case 3: return le === 2;
			case 4: return _e.test(t.slice(n, r));
			case 5: return ye(t.slice(n, r));
			case 6: {
				let e = t.slice(n, r);
				return !!e && Number.isInteger(Number(e));
			}
			case 7: return r > n && t.charCodeAt(r - 1) === 37 && ye(t.slice(n, r - 1));
			case 8: return ve.test(t.slice(n, r));
			default: return be(t, n, r);
		}
	}, we = new Set(typeof E == "string" ? E.split(" ") : E), V = (e, t, n, r, i, a) => {
		let o = br(t, n, r) ^ (i ? 2654435769 : 0), s = e.get(o);
		if (s !== void 0) outer: for (let e = 0; e < s.length; e++) {
			let a = s[e];
			if (a.imp === i && a.k.length === r - n) {
				for (let e = 0; e < a.k.length; e++) if (a.k.charCodeAt(e) !== t.charCodeAt(n + e)) continue outer;
				return a.id;
			}
		}
		else e.set(o, s = []);
		let c = t.slice(n, r), l = a(c);
		return s.push({
			k: c,
			imp: i,
			id: l
		}), l;
	}, Te = /* @__PURE__ */ new Map(), Ee = /* @__PURE__ */ new Map(), De = 2, Oe = 4096, ke = (e, t) => {
		let n = [], r = 0, i = 0, a = 0;
		for (let t = 0; t < e.length; t++) {
			let o = e.charCodeAt(t);
			r === 0 && i === 0 && o === 58 ? (n.push(e.slice(a, t)), a = t + 1) : o === 91 ? r++ : o === 93 ? r-- : o === 40 ? i++ : o === 41 && i--;
		}
		n.push(e.slice(a));
		let o = n[0];
		if (n.length > 1) {
			let e = [], t = [];
			for (let r of n) r.charCodeAt(0) === 91 || we.has(r) ? (t.length && (e.push(...t.sort()), t = []), e.push(r)) : t.push(r);
			t.length && e.push(...t.sort()), o = e.join(":");
		}
		let s = t ? o + " !" : o, c = Ee.get(s);
		return c === void 0 && Ee.set(s, c = De++), c;
	}, Ae = /* @__PURE__ */ new Map(), je = r, Me = r + 4096, Ne = () => je++, Pe = 2097152, Fe = 8192, Ie = new Int32Array(Fe), Le = Array(Fe).fill(null), Re = new Int32Array(Fe), ze = new Int32Array(Fe), Be = new Uint8Array(Fe), Ve = 0, He = (e, t, n, r, i, a, o, s) => {
		let c = e;
		if (Le[e] !== null) {
			if (Le[e | 1] === null) c = e | 1;
			else if (!(Ve++ & 3)) c = e | Ve >> 2 & 1;
			else return;
		}
		Le[c] = t.slice(n, r), Ie[c] = i, Re[c] = a, ze[c] = o, Be[c] = s;
	}, Ue = () => Le.fill(null), We = 256, Ge = [
		new Int32Array(We),
		new Int32Array(We),
		new Int32Array(We),
		new Int32Array(We)
	], [Ke, qe, Je, Ye] = Ge, Xe = new Uint8Array(We), Ze = new Uint8Array(We), Qe = () => {
		We *= 2, Ge = Ge.map((e) => {
			let t = new Int32Array(We);
			return t.set(e), t;
		}), [Ke, qe, Je, Ye] = Ge;
		let e = new Uint8Array(We);
		e.set(Xe), Xe = e, Ze = new Uint8Array(We);
	}, $e = 64, et = new Int32Array($e), tt = new Int32Array($e), nt = new Int32Array(r), rt = 2048, it = 21, at = new Float64Array(rt), ot = new Int32Array(rt), st = 0, ct = (e, t) => {
		if (e === 0 && t < r) return nt[t] === st ? 1 : (nt[t] = st, 0);
		let n = e * 2097152 + t + 1, i = Math.imul(n, 2654435761) >>> it;
		for (; ot[i] === st;) {
			if (at[i] === n) return 1;
			i = i + 1 & rt - 1;
		}
		return at[i] = n, ot[i] = st, 0;
	}, lt = (e, t, n, r, i) => {
		if (n - t >= 2 && e.charCodeAt(t) === 91 && e.charCodeAt(n - 1) === 93) {
			let r = -1;
			for (let i = t + 1; i < n - 1; i++) if (e.charCodeAt(i) === 58) {
				r = i;
				break;
			}
			return r === -1 || r === t + 1 ? vr : V(Ae, e, t + 1, r, 0, Ne);
		}
		if (r >= 0 && c[r] >= 0) return c[r];
		for (let t = i - 1; t >= 0; t--) {
			let r = tt[t];
			if (r > n) continue;
			let i = et[t], a = n - r;
			if (N[i] === 1 && a > 0 && a <= P) {
				let t = e.charCodeAt(r);
				if (F === !1 || t !== 91 && t !== 40) {
					let t = ne(i, e, r, n);
					if (t >= 0) return t;
				}
			}
			let o = l[i];
			if (o < 0) continue;
			let s = f[o], c = u[s], m = u[s + 1];
			if (c === m) continue;
			he(e, r, n);
			let h = A[o] - c;
			for (let t = c; t < m; t++) if (B(d[t], e, r, n)) return p[h + t];
		}
		return vr;
	}, ut = (e) => {
		let t = e.length, n = 0, c = 0, u = !1;
		(De > Oe || Te.size > Oe) && (Te = /* @__PURE__ */ new Map(), Ee = /* @__PURE__ */ new Map(), De = 2, Ue()), je > Me && (Ae = /* @__PURE__ */ new Map(), je = r, Ue());
		let d = 0;
		for (; d < t;) {
			let f = e.charCodeAt(d);
			if (f === 32 || f >= 9 && f <= 13 || f >= 160 && me(f)) {
				f !== 32 && (u = !0), d++;
				continue;
			}
			let p = d, m = 0;
			for (; d < t;) {
				if (f = e.charCodeAt(d), f <= 32) {
					if (f === 32) break;
					if (f >= 9 && f <= 13) {
						u = !0;
						break;
					}
				} else if (f >= 160 && me(f)) {
					u = !0;
					break;
				}
				m = Math.imul(m ^ f, 16777619), d++;
			}
			let h = d, g = h - p;
			n === We && Qe();
			let _ = n++;
			Ke[_] = p, qe[_] = h, c += g, m ^= Math.imul(g, 2654435761);
			let v = m ^ m >>> 15, y = v & 8190;
			{
				let t = -1;
				if (Ie[y] === v && Le[y] !== null && Le[y].length === g ? t = y : Ie[y | 1] === v && Le[y | 1] !== null && Le[y | 1].length === g && (t = y | 1), t >= 0) {
					let n = Le[t], r = !0;
					for (let t = 0; t < g; t++) if (n.charCodeAt(t) !== e.charCodeAt(p + t)) {
						r = !1;
						break;
					}
					if (r) {
						Je[_] = Re[t], Ye[_] = ze[t], Xe[_] = Be[t];
						continue;
					}
				}
			}
			let b = p;
			if (ie !== 0) {
				if (h - p <= ie || !e.startsWith(L, p)) {
					Je[_] = vr, He(y, e, p, h, v, vr, 0, 0);
					continue;
				}
				b = p + ie;
			}
			let x = 0, S = 0, C = -1, w = -1;
			for (let t = b; t < h; t++) {
				let n = e.charCodeAt(t);
				if (x === 0 && S === 0) {
					if (n === 58) {
						C = t;
						continue;
					}
					if (n === 47) {
						w = t;
						continue;
					}
				}
				n === 91 ? x++ : n === 93 ? x-- : n === 40 ? S++ : n === 41 && S--;
			}
			let T = C >= b ? C + 1 : b, E = T, D = h, O = !1, k = 0;
			D > E && e.charCodeAt(D - 1) === 33 ? (O = !0, D--) : D > E && e.charCodeAt(E) === 33 && (O = !0, E++, k = 1);
			let A = -1;
			w > T && (A = w + k, A >= D && (A = -1));
			let M = E;
			D - E > 1 && e.charCodeAt(E) === 45 && (M = E + 1);
			let P = 0, F = 0, ee = 0, te = -1, ne = 0;
			(l[0] >= 0 || N[0] === 1) && (et[0] = 0, tt[0] = M, ne = 1);
			let I = yr, re = 0;
			for (let t = M; t < D; t++) if (t === A && (I = F < ee ? yr : P, re = ne), P !== yr) {
				let n = e.charCodeAt(t), r = -1;
				if (F < ee) o.charCodeAt(F) === n ? (F++, F === ee && (r = P = te)) : P = yr;
				else {
					let e = i[P], t = i[P + 1], c = yr;
					for (let i = e; i < t; i++) {
						let e = a[i];
						if (o.charCodeAt(e) === n) {
							a[i + 1] - e === 1 ? r = c = s[i] : (F = e + 1, ee = a[i + 1], te = s[i], c = P);
							break;
						}
					}
					P = c;
				}
				if (r >= 0 && (l[r] >= 0 || N[r] === 1) && t + 1 < D && e.charCodeAt(t + 1) === 45) {
					if (ne === $e) {
						$e *= 2;
						let e = new Int32Array($e);
						e.set(et), et = e;
						let t = new Int32Array($e);
						t.set(tt), tt = t;
					}
					et[ne] = r, tt[ne] = t + 2, ne++;
				}
			}
			A === D && (I = F < ee ? yr : P, re = ne);
			let ae = F < ee ? yr : P, oe, se = !1;
			if (A >= 0) {
				if (se = !0, oe = lt(e, E, A, I, re), oe !== vr && oe < r && j[oe]) {
					let t = lt(e, E, D, ae, ne);
					t !== vr && t !== oe && (oe = t, se = !1);
				} else oe === vr && (oe = lt(e, E, D, ae, ne), se = !1);
			} else oe = lt(e, E, D, ae, ne);
			let R = 0, ce = 0;
			oe === vr ? Je[_] = vr : (ce = +!!se, R = b >= C ? +!!O : V(Te, e, b, C, +!!O, (e) => ke(e, O)), Je[_] = oe, Xe[_] = ce, Ye[_] = R), He(y, e, p, h, v, oe, R, ce);
		}
		if (n === 0) return "";
		if (n === 1) return Ke[0] === 0 && qe[0] === t ? e : e.slice(Ke[0], qe[0]);
		if (n * k > rt) {
			for (; n * k > rt;) rt <<= 1, it--;
			at = new Float64Array(rt), ot = new Int32Array(rt);
		}
		if (De >= Pe || je >= Pe) throw Error("cn: too many distinct classes in one merge");
		st = st + 1 | 0, st === 0 && (nt.fill(0), ot.fill(0), st = 1);
		let f = !1;
		for (let e = n - 1; e >= 0; e--) {
			let t = Je[e];
			if (t === vr) {
				Ze[e] = 1;
				continue;
			}
			let n = Ye[e];
			if (ct(n, t) === 1) Ze[e] = 0, f = !0;
			else if (Ze[e] = 1, t < r) {
				let r = D[t];
				if (r >= 0) for (let e = b[r]; e < b[r + 1]; e++) ct(n, x[e]);
				if (Xe[e] & 1) for (let e = 0; e < S.length; e++) S[e] === t && ct(n, C[e]);
			}
		}
		if (!f && !u && t === c + n - 1) return e;
		let p = "", m = 0;
		for (; m < n;) {
			if (!Ze[m]) {
				m++;
				continue;
			}
			let t = Ke[m], r = qe[m], i = m + 1;
			for (; i < n && Ze[i] && Ke[i] === r + 1 && e.charCodeAt(r) === 32;) r = qe[i], i++;
			p.length > 0 && (p += " "), p += e.slice(t, r), m = i;
		}
		return p;
	}, dt = 16384, ft = new Int32Array(dt * 2), pt = 0, mt = 1, ht = Object.create(null), gt = Object.create(null), _t = /* @__PURE__ */ new Map(), vt = /* @__PURE__ */ new Map(), yt = 0, bt = 0, H = () => {
		pt ^= dt, mt = mt + 1 | 0, bt = 0;
	}, xt = (e) => {
		let t = ht[e];
		if (t !== void 0) return t;
		let n = xr(e, 0, e.length), r = (n & 16383) + pt, i = ft[r] === (n ^ mt) || ft[r ^ dt] === (n ^ mt - 1);
		return i && (t = gt[e], t !== void 0) ? (ht[e] = t, t) : (t = ut(e), i ? (ht[e] = t, ++yt > I && (yt = 0, gt = ht, ht = Object.create(null), H())) : (ft[r] = n ^ mt, ++bt > dt && H()), t);
	}, St = (e) => {
		let t = _t.get(e);
		if (t !== void 0) return t;
		let n = xr(e, 0, e.length), r = (n & 16383) + pt, i = ft[r] === (n ^ mt) || ft[r ^ dt] === (n ^ mt - 1);
		return i && (t = vt.get(e), t !== void 0) ? (_t.set(e, t), t) : (t = ut(e), i ? (_t.set(e, t), ++yt > I && (yt = 0, vt = _t, _t = /* @__PURE__ */ new Map(), H())) : (ft[r] = n ^ mt, ++bt > dt && H()), t);
	}, Ct = (e) => {
		let t = xr(e, 0, e.length), n = (t & 16383) + pt;
		return ft[n] === (t ^ mt) || ft[n ^ dt] === (t ^ mt - 1) || (ft[n] = t ^ mt, ++bt > dt && H(), !1);
	}, wt = I === 0 ? ut : _r ? (e) => {
		let t = _t.get(e);
		return t === void 0 ? St(e) : t;
	} : xt;
	return {
		merge: function() {
			return arguments.length === 1 && typeof arguments[0] == "string" ? wt(arguments[0]) : wt(Tr.apply(null, arguments));
		},
		mergeString: wt,
		seenBefore: I === 0 ? () => !1 : Ct,
		mergeUncached: ut
	};
}, Cr = (e, t) => {
	if (!e) return "";
	if (typeof e == "string") return e;
	let n = "";
	if (typeof e.length == "number" && (!t || Array.isArray(e))) {
		let r = e;
		for (let e = 0; e < r.length; e++) {
			let i = r[e];
			if (!i) continue;
			let a = typeof i == "string" ? i : Cr(i, t);
			a && (n && (n += " "), n += a);
		}
		return n;
	}
	if (t) {
		if (typeof e == "number") return "" + e;
		if (typeof e == "object") for (let t in e) e[t] && (n && (n += " "), n += t);
	}
	return n;
}, wr = (e, t) => {
	let n = "";
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (!i) continue;
		let a = typeof i == "string" ? i : Cr(i, t);
		a && (n && (n += " "), n += a);
	}
	return n;
}, Tr = function() {
	return wr(arguments, !1);
}, Er = 256, Dr = 16, Or = 1024, kr = 4096, Ar = (e, t) => {
	let n = t === void 0 ? () => !0 : t.seenBefore, r = t === void 0 ? e : t.mergeUncached, i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = 0, s = null, c = null, l = [], u = [], d = 0, f = (t, n, r) => {
		c === null && (c = Array(kr).fill(""), l = Array(kr).fill(""), u = Array(kr).fill(""));
		let i = xr(t, 0, t.length) & 4094;
		if (c[i] === t && l[i] === n) return u[i];
		if (c[i | 1] === t && l[i | 1] === n) return u[i | 1];
		let a = e(r ? n + " " + t : t), o = c[i] === "" ? i : i | (c[i | 1] === "" ? 1 : d++ & 1);
		return c[o] = t, l[o] = n, u[o] = a, a;
	}, p = (e, t, n, r) => {
		let i = 0;
		if (t) {
			if (t !== e.a0) return !1;
			i = 1;
		}
		if (n) {
			if (n !== (i === 0 ? e.a0 : e.a1)) return !1;
			i++;
		}
		if (r) {
			if (r !== (i === 0 ? e.a0 : i === 1 ? e.a1 : e.a2)) return !1;
			i++;
		}
		return i === e.t;
	}, m = (e, t) => {
		let n = e.a, r = 0;
		for (let e = 0; e < t.length; e++) {
			let i = t[e];
			if (i) {
				if (i !== n[r]) return !1;
				r++;
			}
		}
		return r === e.t;
	}, h = (t, c) => {
		let l = t.length, u = s === null ? null : s.n;
		if (!c) {
			if (u !== null && m(u, t)) return s = u, u.r;
			if (s !== null && s !== u && m(s, t)) return s.r;
		}
		let d = "", p = -1, h = 0, g = !1;
		for (let e = 0; e < l; e++) {
			let n = t[e];
			if (n) {
				if (typeof n != "string") {
					if (n = t[e] = Cr(n, !0), !n) continue;
					g = !0;
				}
				p < 0 && (d = n, p = e), h++;
			}
		}
		if (h === 0) return "";
		if (h === 1) return e(d);
		if (g) {
			if (u !== null && m(u, t)) return s = u, u.r;
			if (s !== null && s !== u && m(s, t)) return s.r;
		}
		let _ = i.get(d);
		_ === void 0 && (_ = a.get(d), _ !== void 0 && i.set(d, _));
		let v = null;
		if (_ !== void 0) {
			if (_.skip > 0) {
				_.skip--, s = null;
				let e = d;
				for (let n = p + 1; n < l; n++) {
					let r = t[n];
					r && (e += " " + r);
				}
				return f(e, "", !1);
			}
			let e = _.e;
			outer: for (let n = 0; n < e.length; n++) {
				let r = e[n];
				if (r.t !== h) continue;
				let i = r.a, a = 1;
				for (let e = p + 1; e < l; e++) {
					let n = t[e];
					if (n && n !== i[a++]) continue outer;
				}
				v = r;
				break;
			}
			v !== null && (_.miss = 0);
		}
		if (v === null) {
			let s = d, c = [d];
			for (let e = p + 1; e < l; e++) {
				let n = t[e];
				n && (s += " " + n, c.push(n));
			}
			if (!n(s)) return r(s);
			v = {
				r: e(s),
				t: c.length,
				a0: c[0],
				a1: c[1],
				a2: c[2] ?? "",
				a: c,
				n: null
			}, _ === void 0 ? i.set(d, _ = {
				e: [],
				miss: 0,
				skip: 0,
				at: 0
			}) : ++_.miss > Dr && (_.miss = Dr, _.skip = Or, _.e.length = 0, _.at = 0);
			let u = _.e;
			u.length < Er ? u.push(v) : (u[_.at] = v, _.at = _.at + 1 & 255), ++o > 1e3 && (o = 0, a = i, i = /* @__PURE__ */ new Map());
		}
		return s !== null && s !== v && (s.n = v), s = v, v.r;
	}, g = (t) => Array.isArray(t) ? h(t.slice(), !1) : e(Cr(t, !0));
	return function(t, n, r) {
		let a = arguments.length;
		if ((a | 1) == 3) {
			let e = s;
			if (e !== null) {
				let i = e.n;
				if (i !== null && p(i, t, n, r)) return s = i, i.r;
				if (e !== i && p(e, t, n, r)) return e.r;
			}
			if (a === 2 && typeof n == "string" && n !== "") {
				let e = i.get(t);
				if (e !== void 0 && e.skip > 0) return e.skip--, s = null, f(n, t, !0);
			}
			return h([
				t,
				n,
				r
			], !0);
		}
		if (a === 1) return typeof t == "string" ? e(t) : g(t);
		let o = s;
		if (o !== null) {
			let e = o.n;
			if (e !== null) {
				let t = e.a, n = 0, r = !0;
				for (let e = 0; e < a; e++) {
					let i = arguments[e];
					if (i) {
						if (i !== t[n]) {
							r = !1;
							break;
						}
						n++;
					}
				}
				if (r && n === e.t) return s = e, e.r;
			}
			if (o !== e) {
				let e = o.a, t = 0, n = !0;
				for (let r = 0; r < a; r++) {
					let i = arguments[r];
					if (i) {
						if (i !== e[t]) {
							n = !1;
							break;
						}
						t++;
					}
				}
				if (n && t === o.t) return o.r;
			}
		}
		let c = [];
		for (let e = 0; e < a; e++) c.push(arguments[e]);
		return h(c, !0);
	};
}, jr = /* @__PURE__ */ Sr(gr), Y = /* @__PURE__ */ Ar(jr.mergeString, jr);
jr.merge;
// node_modules/.pnpm/react@19.3.1/node_modules/react/cjs/react-jsx-runtime.production.js
var Mr = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), X = (/* @__PURE__ */ o(((e, t) => {
	t.exports = Mr();
})))(), Nr = J("group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding type-footnote font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground hover:bg-primary/80",
			outline: "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
			secondary: "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
			ghost: "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
			destructive: "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-8 gap-2 px-3 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
			xs: "h-6 gap-1 rounded-[min(var(--radius-md),12px)] px-2 type-caption-1 in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3",
			sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-3 type-footnote in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-4",
			lg: "h-9 gap-2 px-3 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
			icon: "size-8",
			"icon-xs": "size-6 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
			"icon-sm": "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
			"icon-lg": "size-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function Pr({ className: e, variant: t = "default", size: n = "default", ...r }) {
	return /* @__PURE__ */ (0, X.jsx)(Pn, {
		"data-slot": "button",
		className: Y(Nr({
			variant: t,
			size: n,
			className: e
		})),
		...r
	});
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/fastHooks.mjs
var Fr = [], Ir = void 0;
function Lr() {
	return Ir;
}
function Rr(e) {
	Fr.push(e);
}
function zr(e) {
	let t = (t, n) => {
		let r = Lt(Vr).current, i;
		try {
			Ir = r;
			for (let e of Fr) e.before(r);
			i = e(t, n);
			for (let e of Fr) e.after(r);
			r.didInitialize = !0;
		} finally {
			Ir = void 0;
		}
		return i;
	};
	return t.displayName = e.displayName || e.name, t;
}
function Br(e) {
	return /*#__PURE__*/ _.forwardRef(zr(e));
}
function Vr() {
	return { didInitialize: !1 };
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useOnMount.mjs
function Hr(e) {
	_.useEffect(e, Sn);
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useTimeout.mjs
var Ur = 0, Z = class e {
	static create() {
		return new e();
	}
	currentId = Ur;
	start(e, t) {
		this.clear(), this.currentId = setTimeout(() => {
			this.currentId = Ur, t();
		}, e);
	}
	isStarted() {
		return this.currentId !== Ur;
	}
	clear = () => {
		this.currentId !== Ur && (clearTimeout(this.currentId), this.currentId = Ur);
	};
	disposeEffect = () => this.clear;
};
function Wr() {
	let e = Lt(Z.create).current;
	return Hr(e.disposeEffect), e;
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/platform/shared.mjs
function Gr() {
	return typeof navigator > "u" ? {
		userAgent: "",
		platform: "",
		maxTouchPoints: 0
	} : {
		userAgent: navigator.userAgent,
		platform: navigator.platform ?? "",
		maxTouchPoints: navigator.maxTouchPoints ?? 0
	};
}
var { userAgent: Kr, platform: qr, maxTouchPoints: Jr } = Gr(), Yr = Kr.toLowerCase(), Xr = qr.toLowerCase(), Zr = /^i(os$|p)/.test(Xr) || Xr === "macintel" && Jr > 1, Qr = "android", $r = Xr === Qr || Yr.includes(Qr), ei = !Zr && Xr.startsWith("mac");
Xr.startsWith("win"), !$r && /^(linux|chrome os)/.test(Xr);
var ti = ei || Zr, ni = typeof CSS < "u" && !!CSS.supports?.("-webkit-backdrop-filter:none");
!ni && Yr.includes("firefox"), !ni && Yr.includes("chrom");
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/platform/screen-reader.mjs
var ri = ti, ii = /jsdom|happydom/.test(Yr);
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/floating-ui-react/utils/event.mjs
function ai(e) {
	e.preventDefault(), e.stopPropagation();
}
function oi(e) {
	return "nativeEvent" in e;
}
function si(e) {
	return e.pointerType === "" && e.isTrusted ? !0 : $r && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
function ci(e) {
	return ii ? !1 : !$r && e.width === 0 && e.height === 0 || e.type === "pointerdown" && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse" && ($r || e.buttons === 0) || e.width < 1 && e.height < 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "touch";
}
function li(e, t) {
	let n = ["mouse", "pen"];
	return t || n.push("", void 0), n.includes(e);
}
function ui(e) {
	let t = e.type;
	return t === "click" || t === "mousedown" || t === "keydown" || t === "keyup";
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/shadowDom.mjs
function di(e) {
	let t = e.activeElement;
	for (; t?.shadowRoot?.activeElement != null;) t = t.shadowRoot.activeElement;
	return t;
}
function Q(e, t) {
	if (!e || !t) return !1;
	let n = t.getRootNode?.();
	if (e.contains(t)) return !0;
	if (n && yt(n)) {
		let n = t;
		for (; n;) {
			if (e === n) return !0;
			n = n.parentNode || n.host;
		}
	}
	return !1;
}
function fi(e, t) {
	let n = e;
	for (; n;) {
		if (_t(n) && n.matches(t)) return n;
		n = n.assignedSlot ?? n.parentNode ?? (yt(n) ? n.host : null);
	}
	return null;
}
function pi(e) {
	return "composedPath" in e ? e.composedPath()[0] ?? e.target : e.target;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/floating-ui-react/utils/constants.mjs
var mi = "data-base-ui-focusable", hi = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])", gi = "data-starting-style", _i = "data-ending-style", vi = { [gi]: "" }, yi = { [_i]: "" }, bi = { transitionStatus(e) {
	return e === "starting" ? vi : e === "ending" ? yi : null;
} }, xi = "data-open", Si = "data-closed", Ci = "data-anchor-hidden", wi = "data-popup-open", Ti = "data-pressed", Ei = { [wi]: "" }, Di = {
	[wi]: "",
	[Ti]: ""
}, Oi = { [xi]: "" }, ki = { [Si]: "" }, Ai = { [Ci]: "" }, ji = { open(e) {
	return e ? Ei : null;
} }, Mi = { open(e) {
	return e ? Di : null;
} }, Ni = {
	open(e) {
		return e ? Oi : ki;
	},
	anchorHidden(e) {
		return e ? Ai : null;
	}
}, Pi = {
	...Ni,
	...bi
}, Fi = "data-trigger-disabled";
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/floating-ui-react/utils/element.mjs
function Ii(e, t) {
	if (!_t(e)) return !1;
	let n = e;
	if (t.hasElement(n)) return !n.hasAttribute(Fi);
	for (let [, e] of t.entries()) if (Q(e, n)) return !e.hasAttribute(Fi);
	return !1;
}
function Li(e, t) {
	if (t == null) return !1;
	if ("composedPath" in e) return e.composedPath().includes(t);
	let n = e;
	return n.target != null && t.contains(n.target);
}
function Ri(e) {
	return e.matches("html,body");
}
function zi(e) {
	return vt(e) && e.matches("input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])");
}
function Bi(e) {
	return fi(e, `button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${hi}`) != null;
}
function Vi(e) {
	return e ? e.getAttribute("role") === "combobox" && zi(e) : !1;
}
function Hi(e) {
	return e ? e.hasAttribute("data-base-ui-focusable") ? e : e.querySelector("[data-base-ui-focusable]") || e : null;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/floating-ui-react/hooks/useHoverShared.mjs
function Ui(e, t) {
	return t != null && !li(t) ? 0 : typeof e == "function" ? e() : e;
}
function Wi(e, t, n) {
	let r = Ui(e, n);
	return typeof r == "number" ? r : r?.[t];
}
function Gi(e) {
	return typeof e == "function" ? e() : e;
}
function Ki(e, t) {
	return t || e === "click" || e === "mousedown";
}
function qi(e) {
	return e?.includes("mouse") && e !== "mousedown";
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/createBaseUIEventDetails.mjs
function Ji(e, t, n, r) {
	let i = !1, a = !1, o = r ?? Cn;
	return {
		reason: e,
		event: t ?? new Event("base-ui"),
		cancel() {
			i = !0;
		},
		allowPropagation() {
			a = !0;
		},
		get isCanceled() {
			return i;
		},
		get isPropagationAllowed() {
			return a;
		},
		trigger: n,
		...o
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/reason-parts.mjs
var Yi = "none", Xi = "trigger-press", Zi = "trigger-hover", Qi = "outside-press", $i = "focus-out", ea = "escape-key", ta = "imperative-action";
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/addEventListener.mjs
function na(e, t, n, r) {
	return e.addEventListener(t, n, r), () => {
		e.removeEventListener(t, n, r);
	};
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/mergeCleanups.mjs
function ra(...e) {
	return () => {
		for (let t = 0; t < e.length; t += 1) {
			let n = e[t];
			n && n();
		}
	};
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useValueAsRef.mjs
function ia(e) {
	let t = Lt(aa, e).current;
	return t.next = e, G(t.effect), t;
}
function aa(e) {
	let t = {
		current: e,
		next: e,
		effect: () => {
			t.current = t.next;
		}
	};
	return t;
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useAnimationFrame.mjs
var oa = null;
globalThis.requestAnimationFrame;
var sa = new class {
	callbacks = [];
	callbacksCount = 0;
	nextId = 1;
	startId = 1;
	isScheduled = !1;
	tick = (e) => {
		this.isScheduled = !1;
		let t = this.callbacks, n = this.callbacksCount;
		if (this.callbacks = [], this.callbacksCount = 0, this.startId = this.nextId, n > 0) for (let n = 0; n < t.length; n += 1) t[n]?.(e);
	};
	request(e) {
		let t = this.nextId;
		return this.nextId += 1, this.callbacks.push(e), this.callbacksCount += 1, this.isScheduled ||= (requestAnimationFrame(this.tick), !0), t;
	}
	cancel(e) {
		let t = e - this.startId;
		t < 0 || t >= this.callbacks.length || this.callbacks[t] !== null && (this.callbacks[t] = null, --this.callbacksCount);
	}
}(), ca = class e {
	static create() {
		return new e();
	}
	static request(e) {
		return sa.request(e);
	}
	static cancel(e) {
		return sa.cancel(e);
	}
	currentId = oa;
	request(e) {
		this.cancel(), this.currentId = sa.request(() => {
			this.currentId = oa, e();
		});
	}
	cancel = () => {
		this.currentId !== oa && (sa.cancel(this.currentId), this.currentId = oa);
	};
	disposeEffect = () => this.cancel;
};
function la() {
	let e = Lt(ca.create).current;
	return Hr(e.disposeEffect), e;
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/visuallyHidden.mjs
var ua = {
	clipPath: "inset(50%)",
	overflow: "hidden",
	whiteSpace: "nowrap",
	border: 0,
	padding: 0,
	width: 1,
	height: 1,
	margin: -1
}, da = {
	...ua,
	position: "fixed",
	margin: 0,
	top: 0,
	left: 0
};
({ ...ua });
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/FocusGuard.mjs
var fa = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let [n, r] = _.useState();
	G(() => {
		ri && ni && r("button");
	}, []);
	let i = {
		tabIndex: 0,
		role: n
	};
	return /*#__PURE__*/ (0, X.jsx)("span", {
		...e,
		ref: t,
		style: da,
		"aria-hidden": !n || void 0,
		...i,
		"data-base-ui-focus-guard": ""
	});
}), pa = Math.min, ma = Math.max, ha = Math.round, ga = Math.floor, _a = (e) => ({
	x: e,
	y: e
}), va = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function ya(e, t, n) {
	return ma(e, pa(t, n));
}
function ba(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function xa(e) {
	return e.split("-")[0];
}
function Sa(e) {
	return e.split("-")[1];
}
function Ca(e) {
	return e === "x" ? "y" : "x";
}
function wa(e) {
	return e === "y" ? "height" : "width";
}
function Ta(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function Ea(e) {
	return Ca(Ta(e));
}
function Da(e, t, n) {
	n === void 0 && (n = !1);
	let r = Sa(e), i = Ea(e), a = wa(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = Ia(o)), [o, Ia(o)];
}
function Oa(e) {
	let t = Ia(e);
	return [
		ka(e),
		t,
		ka(t)
	];
}
function ka(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var Aa = ["left", "right"], ja = ["right", "left"], Ma = ["top", "bottom"], Na = ["bottom", "top"];
function Pa(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? ja : Aa : t ? Aa : ja;
		case "left":
		case "right": return t ? Ma : Na;
		default: return [];
	}
}
function Fa(e, t, n, r) {
	let i = Sa(e), a = Pa(xa(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(ka)))), a;
}
function Ia(e) {
	let t = xa(e);
	return va[t] + e.slice(t.length);
}
function La(e) {
	return {
		top: e.top ?? 0,
		right: e.right ?? 0,
		bottom: e.bottom ?? 0,
		left: e.left ?? 0
	};
}
function Ra(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : La(e);
}
function za(e) {
	let { x: t, y: n, width: r, height: i } = e;
	return {
		width: r,
		height: i,
		top: n,
		left: t,
		right: t + r,
		bottom: n + i,
		x: t,
		y: n
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/floating-ui-react/utils/composite.mjs
function Ba(e) {
	return e.visibility === "hidden" || e.visibility === "collapse";
}
function Va(e, t = e ? U(e) : null) {
	return !e || !e.isConnected || !t || Ba(t) ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility() : t.display !== "none" && t.display !== "contents";
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/floating-ui-react/utils/tabbable.mjs
var Ha = "a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable=\"false\"]),audio[controls],video[controls]";
function Ua(e) {
	let t = e.assignedSlot;
	if (t) return t;
	if (e.parentElement) return e.parentElement;
	let n = e.getRootNode();
	return yt(n) ? n.host : null;
}
function Wa(e) {
	for (let t of Array.from(e.children)) if (pt(t) === "summary") return t;
	return null;
}
function Ga(e, t) {
	let n = Wa(t);
	return !!n && (e === n || Q(n, e));
}
function Ka(e) {
	let t = e ? pt(e) : "";
	return e != null && e.matches(Ha) && (t !== "summary" || e.parentElement != null && pt(e.parentElement) === "details" && Wa(e.parentElement) === e) && (t !== "details" || Wa(e) == null) && (t !== "input" || e.type !== "hidden");
}
function qa(e) {
	if (!Ka(e) || !e.isConnected || e.matches(":disabled")) return !1;
	for (let t = e; t; t = Ua(t)) {
		let n = t !== e, r = pt(t) === "slot";
		if (t.hasAttribute("inert") || n && pt(t) === "details" && !t.open && !Ga(e, t) || t.hasAttribute("hidden") || !r && !Ja(t, n)) return !1;
	}
	return !0;
}
function Ja(e, t) {
	let n = U(e);
	return t ? n.display !== "none" : Va(e, n);
}
function Ya(e) {
	let t = e.tabIndex;
	if (t < 0) {
		let t = pt(e);
		if (t === "details" || t === "audio" || t === "video" || vt(e) && e.isContentEditable) return 0;
	}
	return t;
}
function Xa(e) {
	if (pt(e) !== "input") return null;
	let t = e;
	return t.type === "radio" && t.name !== "" ? t : null;
}
function Za(e, t) {
	let n = Xa(e);
	if (!n) return !0;
	let r = t.find((e) => {
		let t = Xa(e);
		return t?.name === n.name && t.form === n.form && t.checked;
	});
	return r ? r === n : t.find((e) => {
		let t = Xa(e);
		return t?.name === n.name && t.form === n.form;
	}) === n;
}
function Qa(e) {
	if (vt(e) && pt(e) === "slot") {
		let t = e.assignedElements({ flatten: !0 });
		if (t.length > 0) return t;
	}
	return vt(e) && e.shadowRoot ? Array.from(e.shadowRoot.children) : Array.from(e.children);
}
function $a(e, t) {
	Qa(e).forEach((e) => {
		Ka(e) && t.push(e), $a(e, t);
	});
}
function eo(e, t, n) {
	Qa(e).forEach((e) => {
		vt(e) && e.matches(t) && n.push(e), eo(e, t, n);
	});
}
function to(e) {
	return qa(e) && Ya(e) >= 0;
}
function no(e) {
	let t = [];
	return $a(e, t), t.filter(qa);
}
function ro(e) {
	let t = no(e);
	return t.filter((e) => Ya(e) >= 0 && Za(e, t));
}
function io(e, t) {
	let n = ro(e), r = n.length;
	if (r === 0) return;
	let i = di(ln(e)), a = n.indexOf(i);
	return n[a === -1 ? t === 1 ? 0 : r - 1 : a + t];
}
function ao(e) {
	return io(ln(e).body, 1) || e;
}
function oo(e) {
	return io(ln(e).body, -1) || e;
}
function so(e, t, n) {
	if (!e) return null;
	let r = [];
	$a(ln(e).body, r);
	let i = r.indexOf(e);
	if (i === -1) return null;
	let a = r.filter(qa);
	for (let e = 1; e < r.length; e += 1) {
		let o = r[(i + t * e + r.length) % r.length];
		if (!Q(n, o) && to(o) && Za(o, a)) return o;
	}
	return r[i];
}
function co(e, t) {
	let n = t || e.currentTarget, r = e.relatedTarget;
	return !r || !Q(n, r);
}
function lo(e) {
	ro(e).forEach((e) => {
		e.dataset.tabindex = e.getAttribute("tabindex") || "", e.setAttribute("tabindex", "-1");
	});
}
function uo(e) {
	let t = [];
	eo(e, "[data-tabindex]", t), t.forEach((e) => {
		let t = e.dataset.tabindex;
		delete e.dataset.tabindex, t ? e.setAttribute("tabindex", t) : e.removeAttribute("tabindex");
	});
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/floating-ui-react/utils/nodes.mjs
function fo(e, t, n = !0) {
	return e.filter((e) => e.parentId === t).flatMap((t) => [...!n || t.context?.open ? [t] : [], ...fo(e, t.id, n)]);
}
function po(e, t) {
	let n = [], r = e.find((e) => e.id === t)?.parentId;
	for (; r;) {
		let t = e.find((e) => e.id === r);
		r = t?.parentId, t && (n = n.concat(t));
	}
	return n;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/floating-ui-react/utils/createAttribute.mjs
function mo(e) {
	return `data-base-ui-${e}`;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/floating-ui-react/utils/enqueueFocus.mjs
var ho = 0;
function go(e, t = {}) {
	let { preventScroll: n = !1, sync: r = !1, shouldFocus: i } = t;
	cancelAnimationFrame(ho);
	function a() {
		(!i || i()) && e?.focus({ preventScroll: n });
	}
	if (r) return a(), xn;
	let o = requestAnimationFrame(a);
	return ho = o, () => {
		ho === o && (cancelAnimationFrame(o), ho = 0);
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/floating-ui-react/utils/markOthers.mjs
var _o = "data-base-ui-inert", vo = /* @__PURE__ */ new WeakMap(), yo = /* @__PURE__ */ new WeakSet(), bo = /* @__PURE__ */ new WeakMap(), xo = 0;
function So(e) {
	return e ? yt(e) ? e.host : So(e.parentNode) : null;
}
var Co = (e, t) => t.map((t) => {
	if (e.contains(t)) return t;
	let n = So(t);
	return e.contains(n) ? n : null;
}).filter((e) => e != null), wo = (e) => {
	let t = /* @__PURE__ */ new Set();
	return e.forEach((e) => {
		let n = e;
		for (; n && !t.has(n);) t.add(n), n = n.parentNode;
	}), t;
}, To = (e, t, n) => {
	let r = [], i = (e) => {
		e && !n.has(e) && Array.from(e.children).forEach((e) => {
			pt(e) !== "script" && (t.has(e) ? i(e) : r.push(e));
		});
	};
	return i(e), r;
};
function Eo(e, t, n, { mark: r = !0 }) {
	let i = Co(t, e), a = r ? To(t, wo(i), new Set(i)) : [], o = [], s = [];
	if (n) {
		let e = Co(t, Array.from(t.querySelectorAll("[aria-live]"))), n = i.concat(e);
		To(t, wo(n), new Set(n)).forEach((e) => {
			let t = e.getAttribute("aria-hidden"), n = t !== null && t !== "false", r = (vo.get(e) || 0) + 1;
			vo.set(e, r), o.push(e), r === 1 && n && yo.add(e), n || e.setAttribute("aria-hidden", "true");
		});
	}
	return r && a.forEach((e) => {
		let t = (bo.get(e) || 0) + 1;
		bo.set(e, t), s.push(e), t === 1 && e.setAttribute(_o, "");
	}), xo += 1, () => {
		o.forEach((e) => {
			let t = (vo.get(e) || 0) - 1;
			vo.set(e, t), t || (yo.has(e) || e.removeAttribute("aria-hidden"), yo.delete(e));
		}), r && s.forEach((e) => {
			let t = (bo.get(e) || 0) - 1;
			bo.set(e, t), t || e.removeAttribute(_o);
		}), --xo, xo || (vo = /* @__PURE__ */ new WeakMap(), yo = /* @__PURE__ */ new WeakSet(), bo = /* @__PURE__ */ new WeakMap());
	};
}
function Do(e, t = {}) {
	let { ariaHidden: n = !1, mark: r = !0 } = t, i = ln(e[0]).body;
	return Eo(e, i, n, { mark: r });
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useForcedRerendering.mjs
function Oo() {
	let [, e] = _.useState({});
	return _.useCallback(() => {
		e({});
	}, []);
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useId.mjs
var ko = 0;
function Ao(e, t = "mui") {
	let n = _.useRef(void 0), r = Oo(), i = e ?? n.current;
	return _.useEffect(() => {
		n.current ?? (ko += 1, n.current = `${t}-${ko}`, e ?? r());
	}, [
		e,
		t,
		r
	]), i;
}
var jo = Ft.useId;
function Mo(e, t) {
	if (jo !== void 0) {
		let n = jo();
		return e ?? (t ? `${t}-${n}` : n);
	}
	return Ao(e, t);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/constants.mjs
var No = { style: { transition: "none" } }, Po = "data-base-ui-click-trigger", Fo = { fallbackAxisSide: "end" }, Io = {
	clipPath: "inset(50%)",
	position: "fixed",
	top: 0,
	left: 0
}, Lo = /* @__PURE__ */ c(m(), 1), Ro = /*#__PURE__*/ _.createContext(null), zo = () => _.useContext(Ro), Bo = mo("portal");
function Vo(e = {}) {
	let { ref: t, container: n, componentProps: r = Cn, elementProps: i } = e, a = Mo(), o = zo()?.portalNode, [s, c] = _.useState(null), [l, u] = _.useState(null), d = W((e) => {
		e !== null && u(e);
	}), f = _.useRef(null);
	G(() => {
		if (n === null) {
			f.current && (f.current = null, u(null), c(null));
			return;
		}
		let e = (n && (gt(n) ? n : n.current)) ?? o ?? document.body;
		e == null ? f.current && (f.current = null, u(null), c(null)) : f.current !== e && (f.current = e, u(null), c(e));
	}, [n, o]);
	let p = Dn("div", r, {
		ref: [t, d],
		props: [{
			id: a,
			[Bo]: ""
		}, i]
	}), m = s && p ? /*#__PURE__*/ Lo.createPortal(p, s) : null;
	return {
		node: l,
		nodeId: /*#__PURE__*/ _.isValidElement(p) ? p.props.id : void 0,
		subtree: m
	};
}
var Ho = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, children: a, container: o, portalOwnerRole: s, ...c } = e, { node: l, nodeId: u, subtree: d } = Vo({
		container: o,
		ref: t,
		componentProps: e,
		elementProps: c
	}), f = _.useRef(null), p = _.useRef(null), m = _.useRef(null), h = _.useRef(null), [g, v] = _.useState(null), y = _.useRef(!1), b = g?.modal, x = g?.open, S = !!g && !g.modal && g.open && !!l;
	_.useEffect(() => {
		if (!l || b) return;
		function e(e) {
			l && e.relatedTarget && co(e) && (e.type === "focusin" ? y.current &&= (uo(l), !1) : (lo(l), y.current = !0));
		}
		return ra(na(l, "focusin", e, !0), na(l, "focusout", e, !0));
	}, [l, b]), G(() => {
		l && x === !0 && y.current && (uo(l), y.current = !1);
	}, [x, l]);
	let C = _.useMemo(() => ({
		beforeOutsideRef: f,
		afterOutsideRef: p,
		beforeInsideRef: m,
		afterInsideRef: h,
		portalNode: l,
		setFocusManagerState: v
	}), [l]);
	return /*#__PURE__*/ (0, X.jsxs)(_.Fragment, { children: [d, /*#__PURE__*/ (0, X.jsxs)(Ro.Provider, {
		value: C,
		children: [
			S && l && /*#__PURE__*/ (0, X.jsx)(fa, {
				"data-type": "outside",
				ref: f,
				onFocus: (e) => {
					co(e, l) ? m.current?.focus() : oo(g ? g.domReference : null)?.focus();
				}
			}),
			S && l && /*#__PURE__*/ (0, X.jsx)("span", {
				role: s,
				"aria-owns": u,
				style: Io
			}),
			l && /*#__PURE__*/ Lo.createPortal(a, l),
			S && l && /*#__PURE__*/ (0, X.jsx)(fa, {
				"data-type": "outside",
				ref: p,
				onFocus: (e) => {
					co(e, l) ? h.current?.focus() : (ao(g ? g.domReference : null)?.focus(), g?.closeOnFocusOut && g?.onOpenChange(!1, Ji("focus-out", e.nativeEvent)));
				}
			})
		]
	})] });
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/floating-ui-react/utils/createEventEmitter.mjs
function Uo() {
	let e = /* @__PURE__ */ new Map();
	return {
		emit(t, n) {
			e.get(t)?.forEach((e) => e(n));
		},
		on(t, n) {
			e.has(t) || e.set(t, /* @__PURE__ */ new Set()), e.get(t).add(n);
		},
		off(t, n) {
			e.get(t)?.delete(n);
		}
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/floating-ui-react/components/FloatingTreeStore.mjs
var Wo = class {
	nodesRef = { current: [] };
	events = Uo();
	addNode(e) {
		this.nodesRef.current.push(e);
	}
	removeNode(e) {
		let t = this.nodesRef.current.findIndex((t) => t === e);
		t !== -1 && this.nodesRef.current.splice(t, 1);
	}
}, Go = /*#__PURE__*/ _.createContext(null), Ko = /*#__PURE__*/ _.createContext(null), qo = () => _.useContext(Go)?.id || null, Jo = (e) => {
	let t = _.useContext(Ko);
	return e ?? t;
};
function Yo(e) {
	let t = Mo(), n = Jo(e), r = qo();
	return G(() => {
		if (!t) return;
		let e = {
			id: t,
			parentId: r
		};
		return n?.addNode(e), () => {
			n?.removeNode(e);
		};
	}, [
		n,
		t,
		r
	]), t;
}
function Xo(e) {
	let { children: t, id: n } = e, r = qo();
	return /*#__PURE__*/ (0, X.jsx)(Go.Provider, {
		value: _.useMemo(() => ({
			id: n,
			parentId: r
		}), [n, r]),
		children: t
	});
}
function Zo(e) {
	let { children: t, externalTree: n } = e, r = Lt(() => n ?? new Wo()).current;
	return /*#__PURE__*/ (0, X.jsx)(Ko.Provider, {
		value: r,
		children: t
	});
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/resolveRef.mjs
function Qo(e) {
	return e == null ? e : "current" in e ? e.current : e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/floating-ui-react/components/FloatingFocusManager.mjs
function $o(e, t) {
	let n = mt(pi(e));
	return e instanceof n.KeyboardEvent ? "keyboard" : e instanceof n.FocusEvent ? t || "keyboard" : "pointerType" in e ? e.pointerType || (si(e) ? "keyboard" : t || "mouse") : "touches" in e ? "touch" : e instanceof n.MouseEvent ? t || (e.detail === 0 ? "keyboard" : "mouse") : "";
}
var es = 20, ts = [];
function ns() {
	ts = ts.filter((e) => e.deref()?.isConnected);
}
function rs(e) {
	ns(), e && pt(e) !== "body" && (ts.push(new WeakRef(e)), ts.length > es && (ts = ts.slice(-20)));
}
function is() {
	return ns(), ts[ts.length - 1]?.deref();
}
function as(e) {
	return e ? to(e) ? e : ro(e)[0] || e : null;
}
function os(e) {
	if (e.hasAttribute("tabindex") && !e.hasAttribute("data-tabindex") || !e.getAttribute("role")?.includes("dialog")) return;
	let t = no(e).filter((e) => {
		let t = e.getAttribute("data-tabindex") || "";
		return to(e) || e.hasAttribute("data-tabindex") && !t.startsWith("-");
	}), n = e.getAttribute("tabindex");
	t.length === 0 ? n !== "0" && (e.setAttribute("tabindex", "0"), e.setAttribute("data-tabindex", "0")) : (n !== "-1" || e.hasAttribute("data-tabindex") && e.getAttribute("data-tabindex") !== "-1") && (e.setAttribute("tabindex", "-1"), e.setAttribute("data-tabindex", "-1"));
}
function ss(e) {
	let { context: t, children: n, disabled: r = !1, initialFocus: i = !0, returnFocus: a = !0, explicitReturnFocus: o, restoreFocus: s = !1, modal: c = !0, closeOnFocusOut: l = !0, openInteractionType: u = "", nextFocusableElement: d, previousFocusableElement: f, beforeContentFocusGuardRef: p, externalTree: m, getInsideElements: h } = e, g = t.useState("open"), v = t.useState("domReferenceElement"), y = t.useState("floatingElement"), { events: b, dataRef: x } = t.context, S = W(() => x.current.floatingContext?.nodeId), C = i === !1, w = Vi(v) && C, T = ia(i), E = ia(a), D = ia(o), O = ia(u), k = ia(g), A = Jo(m), j = zo(), M = _.useRef(!1), N = _.useRef(!1), P = _.useRef(!1), F = _.useRef(null), ee = _.useRef(""), te = _.useRef(""), ne = _.useRef(null), I = _.useRef(null), re = pn(ne, p, j?.beforeInsideRef), L = pn(I, j?.afterInsideRef), ie = Wr(), ae = Wr(), oe = la(), se = j != null, R = Hi(y), ce = W((e = R) => e ? ro(e) : []), le = W(() => h?.().filter((e) => e != null) ?? []);
	_.useEffect(() => {
		if (r || !c) return;
		function e(e) {
			e.key === "Tab" && Q(R, di(ln(R))) && ce().length === 0 && !w && ai(e);
		}
		return na(ln(R), "keydown", e);
	}, [
		r,
		R,
		c,
		w,
		ce
	]), _.useEffect(() => {
		if (r || !g) return;
		let e = ln(R);
		function t() {
			P.current = !1;
		}
		function n(e) {
			let t = pi(e), n = le(), r = Q(y, t) || Q(v, t) || Q(j?.portalNode, t) || n.some((e) => e === t || Q(e, t));
			P.current = !r, te.current = e.pointerType || "keyboard", fi(t, "[data-base-ui-click-trigger]") && (N.current = !0, ae.start(0, () => {
				N.current = !1;
			}));
		}
		function i() {
			te.current = "keyboard";
		}
		return ra(na(e, "pointerdown", n, !0), na(e, "pointerup", t, !0), na(e, "pointercancel", t, !0), na(e, "keydown", i, !0), t);
	}, [
		r,
		y,
		v,
		R,
		g,
		j,
		ae,
		le
	]), _.useEffect(() => {
		if (r || !l) return;
		let e = ln(R);
		function n() {
			N.current = !0, ae.start(0, () => {
				N.current = !1;
			});
		}
		function i(e) {
			let t = pi(e);
			to(t) && (F.current = t);
		}
		function a(n) {
			let r = n.relatedTarget, i = n.currentTarget, a = pi(n);
			c && r == null && a != null && Q(y, a) && rs(a), queueMicrotask(() => {
				let o = S(), l = t.context.triggerElements, u = le(), p = r?.hasAttribute(mo("focus-guard")) && [
					ne.current,
					I.current,
					j?.beforeInsideRef.current,
					j?.afterInsideRef.current,
					j?.beforeOutsideRef.current,
					j?.afterOutsideRef.current,
					Qo(f),
					Qo(d)
				].includes(r), m = !(Q(v, r) || Q(y, r) || Q(r, y) || Q(j?.portalNode, r) || u.some((e) => e === r || Q(e, r)) || l.hasMatchingElement((e) => Q(e, r)) || p || A && (fo(A.nodesRef.current, o).find((e) => Q(e.context?.elements.floating, r) || Q(e.context?.elements.domReference, r)) || po(A.nodesRef.current, o).find((e) => [e.context?.elements.floating, Hi(e.context?.elements.floating)].includes(r) || e.context?.elements.domReference === r)));
				if (i === v && R && os(R), s && i !== v && !Va(a) && di(e) === e.body) {
					if (vt(R) && (R.focus(), s === "popup")) {
						oe.request(() => {
							R.focus();
						});
						return;
					}
					let e = ce(), t = F.current, n = (t && e.includes(t) ? t : null) || e[e.length - 1] || R;
					vt(n) && n.focus();
				}
				x.current.insideReactTree ? x.current.insideReactTree = !1 : (w || !c) && r && m && !N.current && (w || r !== is()) && (M.current = !0, t.setOpen(!1, Ji($i, n)));
			});
		}
		function o() {
			P.current || (x.current.insideReactTree = !0, ie.start(0, () => {
				x.current.insideReactTree = !1;
			}));
		}
		let u = vt(v) ? v : null;
		if (y || u) return ra(u && na(u, "focusout", a), u && na(u, "pointerdown", n), y && na(y, "focusin", i), y && na(y, "focusout", a), y && j && na(y, "focusout", o, !0));
	}, [
		r,
		v,
		y,
		R,
		c,
		A,
		j,
		t,
		l,
		s,
		ce,
		w,
		S,
		x,
		ie,
		ae,
		oe,
		d,
		f,
		le
	]), _.useEffect(() => {
		if (r || !y || !g) return;
		let e = Array.from(j?.portalNode?.querySelectorAll(`[${mo("portal")}]`) || []), t = (A ? po(A.nodesRef.current, S()) : []).find((e) => Vi(e.context?.elements.domReference || null))?.context?.elements.domReference, n = Do([
			y,
			...e,
			ne.current,
			I.current,
			j?.beforeOutsideRef.current,
			j?.afterOutsideRef.current,
			...le(),
			t,
			Qo(f),
			Qo(d),
			w ? v : null
		].filter((e) => e != null), {
			ariaHidden: c || w,
			mark: !1
		}), i = Do([y, ...e].filter((e) => e != null));
		return () => {
			i(), n();
		};
	}, [
		g,
		r,
		v,
		y,
		c,
		j,
		w,
		A,
		S,
		d,
		f,
		le
	]), G(() => {
		if (!g || r || !vt(R)) return;
		ee.current = "", te.current = "";
		let e = ln(R), t = di(e);
		queueMicrotask(() => {
			let n = T.current, r = typeof n == "function" ? n(O.current || "") : n;
			if (r === void 0 || r === !1 || Q(R, t)) return;
			let i = null, a = () => (i ??= ce(R), i[0] || R), o;
			o = r === !0 || r === null ? a() : Qo(r), o ||= a();
			let s = Q(R, di(e)), c = x.current.openEvent, l = c?.type === "mousedown" && si(c);
			go(o, {
				sync: l,
				preventScroll: o === R,
				shouldFocus() {
					if (!k.current) return !1;
					if (s) return !0;
					let t = di(e);
					return !(t !== o && Q(R, t));
				}
			});
		});
	}, [
		r,
		g,
		R,
		ce,
		T,
		O,
		k,
		x
	]);
	let ue = _.useRef(null);
	G(() => {
		if (r || !R) {
			ue.current = null;
			return;
		}
		ue.current &&= (ue.current.cancelled = !0, null);
		let e = ln(R), t = di(e), n = O.current == null;
		rs(t);
		function i(e) {
			if (e.open || (ee.current = $o(e.nativeEvent, te.current)), (e.reason === "focus-out" && e.triggerElement?.hasAttribute(mo("focus-guard")) || e.reason === "trigger-hover" && e.nativeEvent.type === "mouseleave") && (M.current = !0), e.reason === "outside-press") {
				if (e.nested) M.current = !1;
				else if (si(e.nativeEvent) || ci(e.nativeEvent)) M.current = !1;
				else {
					let e = !1;
					ln(R).createElement("div").focus({ get preventScroll() {
						return e = !0, !1;
					} }), e ? M.current = !1 : M.current = !0;
				}
			}
		}
		b.on("openchange", i);
		function a(e) {
			let r = E.current, i = typeof r == "function" ? r(e) : r;
			if (i === void 0 || i === !1) return null;
			i === null && (i = !0);
			let a = v?.isConnected ? v : null, o = t?.isConnected && pt(t) !== "body" ? t : null, s = n ? o || a : a || o;
			return s ||= is() || null, typeof i == "boolean" ? s : Qo(i) || s || null;
		}
		return () => {
			b.off("openchange", i);
			let t = di(e), n = le(), r = Q(y, t) || n.some((e) => e === t || Q(e, t)) || A && fo(A.nodesRef.current, S(), !1).some((e) => Q(e.context?.elements.floating, t)), o = E.current, s = ee.current, c = a(s), l = { cancelled: !1 };
			ue.current = l, queueMicrotask(() => {
				ue.current === l && (ue.current = null);
				let n = as(c), i = D.current ?? typeof o != "boolean";
				if (!l.cancelled && o && !M.current && vt(n) && (i || n === t || t === e.body || r)) {
					let e = { preventScroll: !0 };
					s === "keyboard" && (e.focusVisible = !0), n.focus(e);
				}
				M.current = !1;
			});
		};
	}, [
		r,
		y,
		R,
		E,
		D,
		O,
		b,
		A,
		v,
		S,
		le
	]), G(() => {
		if (!ni || g || !y) return;
		let e = di(ln(y));
		vt(e) && zi(e) && Q(y, e) && e.blur();
	}, [g, y]), G(() => {
		if (!r && j) return j.setFocusManagerState({
			modal: c,
			closeOnFocusOut: l,
			open: g,
			onOpenChange: t.setOpen,
			domReference: v
		}), () => {
			j.setFocusManagerState(null);
		};
	}, [
		r,
		j,
		c,
		g,
		t,
		l,
		v
	]), G(() => {
		if (!r && R) return os(R), () => {
			queueMicrotask(ns);
		};
	}, [r, R]);
	let de = !r && (!c || !w) && (se || c);
	return /*#__PURE__*/ (0, X.jsxs)(_.Fragment, { children: [
		de && /*#__PURE__*/ (0, X.jsx)(fa, {
			"data-type": "inside",
			ref: re,
			onFocus: (e) => {
				if (c) {
					let e = ce();
					go(e[e.length - 1]);
				} else j?.portalNode && (M.current = !1, co(e, j.portalNode) ? ao(v)?.focus() : Qo(f ?? j.beforeOutsideRef)?.focus());
			}
		}),
		n,
		de && /*#__PURE__*/ (0, X.jsx)(fa, {
			"data-type": "inside",
			ref: L,
			onFocus: (e) => {
				c ? go(ce()[0]) : j?.portalNode && (l && (M.current = !0), co(e, j.portalNode) ? oo(v)?.focus() : Qo(d ?? j.afterOutsideRef)?.focus());
			}
		})
	] });
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/floating-ui-react/hooks/useClick.mjs
function cs(e, t = {}) {
	let { enabled: n = !0, event: r = "click", toggle: i = !0, ignoreMouse: a = !1, stickIfOpen: o = !0, touchOpenDelay: s = 0, reason: c = Xi } = t, l = e.context.dataRef, u = _.useRef(void 0), d = la(), f = Wr(), p = _.useMemo(() => {
		function t(t, n, r, i) {
			let a = Ji(c, n, r);
			t && i === "touch" && s > 0 ? f.start(s, () => {
				e.setOpen(!0, a);
			}) : e.setOpen(t, a);
		}
		function n(t, n, r) {
			let a = l.current.openEvent, s = e.select("domReferenceElement") !== n;
			return t && s || !t || !i ? !0 : a && (typeof o == "function" ? o() : o) ? !r(a.type) : !1;
		}
		return {
			onPointerDown(e) {
				u.current = li(e.pointerType, !0) && ci(e.nativeEvent) ? "virtual" : e.pointerType;
			},
			onMouseDown(i) {
				let o = u.current, s = i.nativeEvent, c = e.select("open");
				if (i.button !== 0 || r === "click" || li(o, !0) && a) return;
				let l = n(c, i.currentTarget, (e) => e === "click" || e === "mousedown"), f = pi(s), p = zi(f);
				if (p || o === "virtual") {
					t(l, s, p ? f : i.currentTarget, o);
					return;
				}
				let m = i.currentTarget;
				d.request(() => {
					t(l, s, m, o);
				});
			},
			onClick(i) {
				if (r === "mousedown-only") return;
				let o = u.current;
				r === "mousedown" && o ? u.current = void 0 : li(o, !0) && a || t(n(e.select("open"), i.currentTarget, (e) => e === "click" || e === "mousedown" || e === "keydown" || e === "keyup"), i.nativeEvent, i.currentTarget, o);
			},
			onKeyDown() {
				u.current = void 0;
			}
		};
	}, [
		l,
		r,
		a,
		c,
		e,
		o,
		i,
		d,
		f,
		s
	]);
	return _.useMemo(() => n ? { reference: p } : Cn, [n, p]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/floating-ui-react/hooks/useDismiss.mjs
function ls() {
	return !1;
}
function us(e) {
	return {
		escapeKey: typeof e == "boolean" ? e : e?.escapeKey ?? !1,
		outsidePress: typeof e == "boolean" ? e : e?.outsidePress ?? !0
	};
}
function ds(e, t = {}) {
	let { enabled: n = !0, escapeKey: r = !0, outsidePress: i = !0, outsidePressEvent: a = "sloppy", referencePress: o = ls, bubbles: s, externalTree: c } = t, l = e.useState("open"), u = e.useState("floatingElement"), { dataRef: d, events: f } = e.context, p = Jo(c), m = W(typeof i == "function" ? i : () => !1), h = typeof i == "function" ? m : i, g = h !== !1, v = W(() => a), { escapeKey: y, outsidePress: b } = us(s), x = _.useRef(!1), S = _.useRef(!1), C = _.useRef(!1), w = _.useRef(!1), T = _.useRef(!1), E = _.useRef(""), D = _.useRef(null), O = Wr(), k = Wr(), A = Wr(), j = W(() => {
		k.clear(), d.current.insideReactTree = !1;
	}), M = W((e) => {
		let t = d.current.floatingContext?.nodeId;
		return (p ? fo(p.nodesRef.current, t) : []).some((t) => t.context?.open && !t.context.dataRef.current[e]);
	}), N = W((t) => Li(t, e.select("floatingElement")) || Li(t, e.select("domReferenceElement"))), P = W((t) => {
		o() && e.setOpen(!1, Ji(Xi, t.nativeEvent));
	}), F = W((t) => {
		if (!l || !n || !r || t.key !== "Escape") return;
		let i = oi(t) ? t.nativeEvent : t;
		if (T.current || i.isComposing || !y && M("__escapeKeyBubbles")) return;
		let a = Ji(ea, i);
		e.setOpen(!1, a), a.isCanceled || t.preventDefault(), !y && !a.isPropagationAllowed && t.stopPropagation();
	}), ee = W(() => {
		d.current.insideReactTree = !0, k.start(0, j);
	}), te = W((t) => {
		if (!l || !n || t.button !== 0) return;
		let r = pi(t.nativeEvent);
		Q(e.select("floatingElement"), r) && (x.current || (x.current = !0, S.current = !1));
	}), ne = W((e) => {
		l && n && (e.defaultPrevented || e.nativeEvent.defaultPrevented) && x.current && (S.current = !0);
	});
	_.useEffect(() => {
		function e(e) {
			e.open || (w.current = !1);
		}
		return f.on("openchange", e), () => {
			f.off("openchange", e);
		};
	}, [f]), _.useEffect(() => j, [j]), _.useEffect(() => {
		if (!l || !n) return l || (w.current = !1, T.current = !1, E.current = "", D.current = null), j;
		d.current.__escapeKeyBubbles = y, d.current.__outsidePressBubbles = b;
		let t = new Z(), i = ln(u);
		function a() {
			A.clear(), T.current = !0;
		}
		function o() {
			T.current = !0, A.start(ni ? 5 : 0, () => {
				T.current = !1;
			});
		}
		function s() {
			C.current = !0, t.start(0, () => {
				C.current = !1;
			});
		}
		function c() {
			x.current = !1, S.current = !1;
		}
		function f() {
			let e = E.current, t = e === "pen" || !e ? "mouse" : e, n = v(), r = typeof n == "function" ? n() : n;
			return typeof r == "string" ? r : r[t];
		}
		function m(e) {
			let t = f();
			return t === "intentional" && e.type !== "click" || t === "sloppy" && e.type === "click";
		}
		function _(e) {
			let t = d.current.floatingContext?.nodeId, n = p && fo(p.nodesRef.current, t).some((t) => Li(e, t.context?.elements.floating));
			return N(e) || n;
		}
		function k(n) {
			if (m(n)) {
				n.type !== "click" && !N(n) && (t.clear(), C.current = !1), j();
				return;
			}
			if (d.current.insideReactTree) {
				j();
				return;
			}
			let r = pi(n), i = `[${mo("inert")}]`, a = _t(r) ? r.getRootNode() : null, o = Array.from((yt(a) ? a : ln(e.select("floatingElement"))).querySelectorAll(i)), s = e.context.triggerElements;
			if (r && (s.hasElement(r) || s.hasMatchingElement((e) => Q(e, r)))) return;
			let c = _t(r) ? r : null;
			for (; c && !kt(c);) {
				let e = jt(c);
				if (kt(e) || !_t(e)) break;
				c = e;
			}
			if (!(o.length && _t(r) && !Ri(r) && !Q(r, e.select("floatingElement")) && o.every((e) => !Q(c, e)))) {
				if (vt(r) && !("touches" in n)) {
					let e = kt(r), t = U(r), i = /auto|scroll/, a = e || i.test(t.overflowX), o = e || i.test(t.overflowY), s = a && r.clientWidth > 0 && r.scrollWidth > r.clientWidth, c = o && r.clientHeight > 0 && r.scrollHeight > r.clientHeight, l = t.direction === "rtl", u = c && (l ? n.offsetX <= r.offsetWidth - r.clientWidth : n.offsetX > r.clientWidth), d = s && n.offsetY > r.clientHeight;
					if (u || d) return;
				}
				if (!_(n)) {
					if (f() === "intentional") {
						if (n.detail !== 0 && !si(n) && !w.current) return;
						if (C.current) {
							t.clear(), C.current = !1;
							return;
						}
					}
					typeof h == "function" && !h(n) || M("__outsidePressBubbles") || (e.setOpen(!1, Ji(Qi, n)), j());
				}
			}
		}
		function P(t) {
			f() === "sloppy" && t.pointerType !== "touch" && e.select("open") && n && !N(t) && k(t);
		}
		function ee(t) {
			if (f() !== "sloppy" || !e.select("open") || !n || N(t)) return;
			let r = t.touches[0];
			r && (D.current = {
				startTime: Date.now(),
				startX: r.clientX,
				startY: r.clientY,
				dismissOnTouchEnd: !1,
				dismissOnMouseDown: !0
			}, O.start(1e3, () => {
				D.current && (D.current.dismissOnTouchEnd = !1, D.current.dismissOnMouseDown = !1);
			}));
		}
		function te(e, t) {
			let n = pi(e);
			if (!n) return;
			let r = na(n, e.type, () => {
				t(e), r();
			});
		}
		function ne(e) {
			E.current = "touch", te(e, ee);
		}
		function I(e) {
			O.clear(), e.type === "pointerdown" && (e.button === 0 && (w.current = !0), E.current = e.pointerType), (e.type !== "mousedown" || !D.current || D.current.dismissOnMouseDown) && te(e, (e) => {
				e.type === "pointerdown" ? P(e) : k(e);
			});
		}
		function re(e) {
			if (e.type === "pointercancel" && (w.current = !1), !x.current) return;
			let n = S.current;
			c(), f() === "intentional" && (e.type === "pointercancel" ? n && s() : _(e) || (n ? s() : (typeof h != "function" || h(e)) && (t.clear(), C.current = !0, j())));
		}
		function L(e) {
			if (f() !== "sloppy" || !D.current || N(e)) return;
			let t = e.touches[0];
			if (!t) return;
			let n = Math.abs(t.clientX - D.current.startX), r = Math.abs(t.clientY - D.current.startY), i = Math.sqrt(n * n + r * r);
			i > 5 && (D.current.dismissOnTouchEnd = !0), i > 10 && (k(e), O.clear(), D.current = null);
		}
		function ie(e) {
			te(e, L);
		}
		function ae(e) {
			f() === "sloppy" && D.current && !N(e) && (D.current.dismissOnTouchEnd && k(e), O.clear(), D.current = null);
		}
		function oe(e) {
			te(e, ae);
		}
		let se = ra(r && ra(na(i, "keydown", F), na(i, "compositionstart", a), na(i, "compositionend", o)), g && ra(na(i, "click", I, !0), na(i, "pointerdown", I, !0), na(i, "pointerup", re, !0), na(i, "pointercancel", re, !0), na(i, "mousedown", I, !0), na(i, "mouseup", re, !0), na(i, "touchstart", ne, {
			capture: !0,
			passive: !0
		}), na(i, "touchmove", ie, {
			capture: !0,
			passive: !0
		}), na(i, "touchend", oe, {
			capture: !0,
			passive: !0
		})));
		return () => {
			se(), t.clear(), c(), C.current = !1;
		};
	}, [
		d,
		u,
		r,
		g,
		h,
		l,
		n,
		y,
		b,
		F,
		j,
		v,
		M,
		N,
		p,
		e,
		O,
		A
	]);
	let I = _.useMemo(() => ({
		onKeyDown: F,
		onPointerDown: P,
		onClick: P
	}), [F, P]), re = _.useMemo(() => ({
		onKeyDown: F,
		onPointerDown: ne,
		onMouseDown: ne,
		onClickCapture: ee,
		onMouseDownCapture(e) {
			ee(), te(e);
		},
		onPointerDownCapture(e) {
			ee(), te(e);
		},
		onMouseUpCapture: ee,
		onTouchEndCapture: ee,
		onTouchMoveCapture: ee
	}), [
		F,
		ee,
		te,
		ne
	]);
	return _.useMemo(() => n ? {
		reference: I,
		floating: re,
		trigger: I
	} : {}, [
		n,
		I,
		re
	]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/floating-ui-react/hooks/useSyncedFloatingRootContext.mjs
function fs(e) {
	let { popupStore: t, treatPopupAsFloatingElement: n = !1, floatingRootContext: r, floatingId: i, nested: a, onOpenChange: o } = e, s = t.useState("open"), c = t.useState("activeTriggerElement"), l = t.useState(n ? "popupElement" : "positionerElement"), u = o;
	return t.useSyncedValue("floatingId", i), G(() => {
		let e = {
			open: s,
			floatingId: i,
			referenceElement: c,
			floatingElement: l
		};
		_t(c) && (e.domReferenceElement = c), r.state.positionReference === r.state.referenceElement && (e.positionReference = c), r.update(e);
	}, [
		s,
		i,
		c,
		l,
		r
	]), r.context.onOpenChange = u, r.context.nested = a, r;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/useTransitionStatus.mjs
function ps(e, t = !1, n = !1, r = !1) {
	let [i, a] = _.useState(e && t ? "idle" : void 0), [o, s] = _.useState(e && !r);
	return e && !o && (s(!0), a("starting")), !e && o && i !== "ending" && !n && a("ending"), !e && !o && i === "ending" && a(void 0), G(() => {
		if (!e && o && i !== "ending" && n) {
			let e = ca.request(() => {
				a("ending");
			});
			return () => {
				ca.cancel(e);
			};
		}
	}, [
		e,
		o,
		i,
		n
	]), G(() => {
		if (!e || t || i === void 0) return;
		let n = ca.request(() => {
			a(void 0);
		});
		return () => {
			ca.cancel(n);
		};
	}, [
		t,
		e,
		i
	]), G(() => {
		if (!e || !t) return;
		e && o && i !== "idle" && a("starting");
		let n = ca.request(() => {
			a("idle");
		});
		return () => {
			ca.cancel(n);
		};
	}, [
		t,
		e,
		o,
		i
	]), {
		mounted: o,
		setMounted: s,
		transitionStatus: i
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/getFiniteAnimations.mjs
function ms(e, t) {
	return e.getAnimations(t).filter((e) => {
		let t = e.effect?.getTiming();
		return t?.duration !== Infinity && t?.iterations !== Infinity;
	});
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/useAnimationsFinished.mjs
var hs = null;
function gs(e) {
	if (!hs) {
		let e = [];
		hs = e, queueMicrotask(() => {
			hs = null, Lo.flushSync(() => {
				for (let t of e) t();
			});
		});
	}
	hs.push(e);
}
function _s(e, t = !1, n = !1) {
	let r = la();
	return W((i, a = null) => {
		r.cancel();
		let o = Qo(e);
		if (o == null) return;
		let s = o, c = () => {
			n ? gs(() => {
				a?.aborted || i();
			}) : Lo.flushSync(i);
		};
		if (typeof s.getAnimations != "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
			i();
			return;
		}
		function l() {
			Promise.all(ms(s).map((e) => e.finished.then(xn))).then(() => {
				a?.aborted || c();
			}, () => {
				a?.aborted || (ms(s).some((e) => e.pending || e.playState !== "finished") ? l() : c());
			});
		}
		if (t) {
			let e = gi;
			if (!s.hasAttribute(e)) {
				r.request(l);
				return;
			}
			let t = new MutationObserver(() => {
				s.hasAttribute(e) || (t.disconnect(), l());
			});
			t.observe(s, {
				attributes: !0,
				attributeFilter: [e]
			}), a?.addEventListener("abort", () => t.disconnect(), { once: !0 });
		} else r.request(l);
	});
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/useOpenChangeComplete.mjs
function vs(e) {
	let { enabled: t = !0, open: n, ref: r, batch: i = !1, onComplete: a } = e, o = W(a), s = _s(r, n, i);
	_.useEffect(() => {
		if (!t) return;
		let e = new AbortController();
		return s(o, e.signal), () => {
			e.abort();
		};
	}, [
		t,
		n,
		o,
		s
	]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/useUnmountAfterClose.mjs
function ys(e) {
	let { open: t, ref: n, preventUnmountOnClose: r, setPreventUnmountOnClose: i, onUnmount: a, animateInitialOpen: o } = e, s = W(i), { mounted: c, setMounted: l, transitionStatus: u } = ps(t, !1, !1, o), d = !t && r;
	G(() => {
		t && s(!1);
	}, [t, s]);
	let f = _.useRef(c), p = _.useRef(!1), m = Oo(), h = () => {
		f.current = !1, l(!1), a();
	};
	G(() => {
		f.current = c, p.current && (p.current = !1, !t && c && h());
	});
	let g = W(() => {
		f.current && (t ? (p.current = !0, m()) : h());
	});
	return vs({
		enabled: c && !t && !d,
		open: t,
		ref: n,
		onComplete() {
			t || g();
		}
	}), {
		mounted: c,
		transitionStatus: u,
		preventUnmountingOnClose: d,
		forceUnmount: g
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/popupStoreUtils.mjs
var bs = {
	tabIndex: -1,
	[mi]: ""
};
function xs(e) {
	return (t) => t !== "touch" || e.current;
}
function Ss(e, t = !1) {
	let n = Mo(), r = qo() != null, i = Lt(() => e(n, r)).current;
	return fs({
		popupStore: i,
		treatPopupAsFloatingElement: t,
		floatingRootContext: i.state.floatingRootContext,
		floatingId: n,
		nested: r,
		onOpenChange: i.setOpen
	}), i;
}
function Cs({ handle: e, store: t }) {
	return G(() => e.attachStore(t), [e, t]), null;
}
function ws(e) {
	let t = e.context.triggerElements.size;
	e.select("open") && e.state.triggerCount !== t && e.set("triggerCount", t);
}
function Ts(e, t) {
	let n = _.useRef(null);
	return W((r) => {
		let i = n.current;
		if (i !== null) {
			if (i.element === r && i.store === t && i.id === e) return;
			n.current = null;
			let a = i.store;
			a.context.triggerElements.getById(i.id) === i.element && (a.context.triggerElements.delete(i.id), ws(a));
		}
		r !== null && e !== void 0 && (n.current = {
			store: t,
			id: e,
			element: r
		}, t.context.triggerElements.add(e, r), ws(t));
	});
}
function Es(e, t, n, r = !1) {
	let i = e.preventUnmountingOnClose;
	t ? i = !1 : r && (i = !0);
	let a = n?.id ?? null, o = e.activeTriggerId, s = e.activeTriggerElement;
	return (a || t) && (o = a, s = n ?? null), {
		open: t,
		preventUnmountingOnClose: i,
		activeTriggerId: o,
		activeTriggerElement: s,
		openedWithoutTrigger: t ? n == null : e.openedWithoutTrigger
	};
}
function Ds(e) {
	let t = !1;
	return e.preventUnmountOnClose = () => {
		t = !0;
	}, () => t;
}
function Os(e, t, n, r) {
	let i = n.useState("isMountedByTrigger", e), a = Ts(e, n), o = W((t) => {
		let i = n.select("open"), a = n.select("activeTriggerId");
		if (a === e) {
			let e = {
				activeTriggerElement: t,
				...i ? r : null
			};
			n.update(e);
		} else if (a == null && i && !n.state.openedWithoutTrigger) {
			let i = {
				activeTriggerId: e ?? null,
				activeTriggerElement: t,
				...r
			};
			n.update(i);
		}
	}), s = W((e) => {
		a(e), e && o(e);
	});
	return G(() => (s(t.current), () => s(null)), [
		s,
		t,
		n,
		e
	]), G(() => {
		if (i) {
			let e = {
				activeTriggerElement: t.current,
				...r
			};
			n.update(e);
		}
	}, [
		i,
		n,
		t,
		...Object.values(r)
	]), {
		registerTrigger: s,
		isMountedByThisTrigger: i
	};
}
function ks(e, t = {}) {
	let { closeOnActiveTriggerUnmount: n = !1 } = t, r = _.useRef(null), i = e.useState("open");
	G(() => {
		if (!i) {
			r.current = null, e.state.triggerCount !== 0 && e.set("triggerCount", 0), e.state.openedWithoutTrigger && e.set("openedWithoutTrigger", !1);
			return;
		}
		let t = e.context.triggerElements.size, a = {};
		e.state.triggerCount !== t && (a.triggerCount = t);
		let o = e.select("activeTriggerId"), s = null;
		if (o) {
			let t = e.context.triggerElements.getById(o);
			if (t) r.current = o, t !== e.state.activeTriggerElement && (a.activeTriggerElement = t);
			else {
				for (let [t, n] of e.context.triggerElements.entries()) if (n === e.state.activeTriggerElement) {
					a.activeTriggerId = t, a.activeTriggerElement = n, r.current = t;
					break;
				}
				a.activeTriggerId === void 0 && (r.current === o ? s = o : r.current = null);
			}
		} else r.current = null;
		if (!s && !o && !e.state.openedWithoutTrigger && t === 1) {
			let t = e.context.triggerElements.entries().next();
			if (!t.done) {
				let [e, n] = t.value;
				a.activeTriggerId = e, a.activeTriggerElement = n, r.current = e;
			}
		}
		(a.triggerCount !== void 0 || a.activeTriggerId !== void 0 || a.activeTriggerElement !== void 0) && e.update(a), s && n && queueMicrotask(() => {
			if (e.select("open") && e.select("activeTriggerId") === s && !e.context.triggerElements.getById(s)) {
				let t = Ji(Yi);
				e.setOpen(!1, t), t.isCanceled || e.update({
					activeTriggerId: null,
					activeTriggerElement: null
				});
			}
		});
	}, [
		i,
		e,
		e.useState("triggerCount"),
		e.useState("activeTriggerId"),
		e.useState("activeTriggerElement"),
		n
	]);
}
function As(e, t, n, r) {
	let { mounted: i, transitionStatus: a, forceUnmount: o } = ys({
		open: e,
		ref: t.context.popupRef,
		preventUnmountOnClose: t.useState("preventUnmountingOnClose"),
		setPreventUnmountOnClose: (e) => t.set("preventUnmountingOnClose", e),
		animateInitialOpen: r,
		onUnmount() {
			t.update({
				activeTriggerId: null,
				activeTriggerElement: null,
				mounted: !1,
				preventUnmountingOnClose: !1
			}), n?.(), t.context.onOpenChangeComplete?.(!1);
		}
	});
	return Lt(() => (t.set("mounted", i), null)), t.useSyncedValues({
		mounted: i,
		transitionStatus: a
	}), {
		forceUnmount: o,
		transitionStatus: a
	};
}
function js(e, t) {
	e.useSyncedValues(t), G(() => () => {
		e.update({
			activeTriggerProps: Cn,
			inactiveTriggerProps: Cn,
			popupProps: Cn
		});
	}, [e]);
}
function Ms(e, t) {
	G(() => {
		!t && e.state.openMethod !== null && e.set("openMethod", null);
	}, [t, e]), G(() => () => {
		e.state.openMethod !== null && e.set("openMethod", null);
	}, [e]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/popupTriggerMap.mjs
var Ns = class {
	idMap = /* @__PURE__ */ new Map();
	add(e, t) {
		this.idMap.set(e, t);
	}
	delete(e) {
		this.idMap.delete(e);
	}
	hasElement(e) {
		for (let t of this.idMap.values()) if (t === e) return !0;
		return !1;
	}
	hasMatchingElement(e) {
		for (let t of this.idMap.values()) if (e(t)) return !0;
		return !1;
	}
	getById(e) {
		return this.idMap.get(e);
	}
	entries() {
		return this.idMap.entries();
	}
	elements() {
		return this.idMap.values();
	}
	get size() {
		return this.idMap.size;
	}
}, Ps = /* @__PURE__ */ o(((e) => {
	var t = u();
	function n(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var r = typeof Object.is == "function" ? Object.is : n, i = t.useState, a = t.useEffect, o = t.useLayoutEffect, s = t.useDebugValue;
	function c(e, t) {
		var n = t(), r = i({ inst: {
			value: n,
			getSnapshot: t
		} }), c = r[0].inst, u = r[1];
		return o(function() {
			c.value = n, c.getSnapshot = t, l(c) && u({ inst: c });
		}, [
			e,
			n,
			t
		]), a(function() {
			return l(c) && u({ inst: c }), e(function() {
				l(c) && u({ inst: c });
			});
		}, [e]), s(n), n;
	}
	function l(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !r(e, n);
		} catch {
			return !0;
		}
	}
	function d(e, t) {
		return t();
	}
	var f = typeof window > "u" || window.document === void 0 || window.document.createElement === void 0 ? d : c;
	e.useSyncExternalStore = t.useSyncExternalStore === void 0 ? f : t.useSyncExternalStore;
})), Fs = /* @__PURE__ */ o(((e, t) => {
	t.exports = Ps();
})), Is = /* @__PURE__ */ o(((e) => {
	var t = u(), n = Fs();
	function r(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var i = typeof Object.is == "function" ? Object.is : r, a = n.useSyncExternalStore, o = t.useRef, s = t.useEffect, c = t.useMemo, l = t.useDebugValue;
	e.useSyncExternalStoreWithSelector = function(e, t, n, r, u) {
		var d = o(null);
		if (d.current === null) {
			var f = {
				hasValue: !1,
				value: null
			};
			d.current = f;
		} else f = d.current;
		d = c(function() {
			function e(e) {
				if (!a) {
					if (a = !0, o = e, e = r(e), u !== void 0 && f.hasValue) {
						var t = f.value;
						if (u(t, e)) return s = t;
					}
					return s = e;
				}
				if (t = s, i(o, e)) return t;
				var n = r(e);
				return u !== void 0 && u(t, n) ? (o = e, t) : (o = e, s = n);
			}
			var a = !1, o, s, c = n === void 0 ? null : n;
			return [function() {
				return e(t());
			}, c === null ? void 0 : function() {
				return e(c());
			}];
		}, [
			t,
			n,
			r,
			u
		]);
		var p = a(e, d[0], d[1]);
		return s(function() {
			f.hasValue = !0, f.value = p;
		}, [p]), l(p), p;
	};
})), Ls = /* @__PURE__ */ o(((e, t) => {
	t.exports = Is();
})), Rs = Fs(), zs = Ls(), Bs = q(19) ? Us : Ws;
function Vs(e, t, n, r, i) {
	return Bs(e, t, n, r, i);
}
function Hs(e, t, n, r, i) {
	let a = _.useCallback(() => t(e.getSnapshot(), n, r, i), [
		e,
		t,
		n,
		r,
		i
	]);
	return (0, Rs.useSyncExternalStore)(e.subscribe, a, a);
}
Rr({
	before(e) {
		e.syncIndex = 0, e.didInitialize || (e.syncTick = 1, e.syncHooks = [], e.didChangeStore = !0, e.getSnapshot = () => {
			let t = !1;
			for (let n = 0; n < e.syncHooks.length; n += 1) {
				let r = e.syncHooks[n], i = r.selector(r.store.state, r.a1, r.a2, r.a3);
				Object.is(r.value, i) || (t = !0, r.value = i);
			}
			return t && (e.syncTick += 1), e.syncTick;
		});
	},
	after(e) {
		e.syncHooks.length > 0 && (e.didChangeStore && (e.didChangeStore = !1, e.subscribe = (t) => {
			let n = /* @__PURE__ */ new Set();
			for (let t of e.syncHooks) n.add(t.store);
			let r = [];
			for (let e of n) r.push(e.subscribe(t));
			return () => {
				for (let e of r) e();
			};
		}), (0, Rs.useSyncExternalStore)(e.subscribe, e.getSnapshot, e.getSnapshot));
	}
});
function Us(e, t, n, r, i) {
	let a = Lr();
	if (!a) return Hs(e, t, n, r, i);
	let o = a.syncIndex;
	a.syncIndex += 1;
	let s;
	return a.didInitialize ? (s = a.syncHooks[o], s.store === e && s.selector === t && Object.is(s.a1, n) && Object.is(s.a2, r) && Object.is(s.a3, i) || (s.store !== e && (a.didChangeStore = !0), s.store = e, s.selector = t, s.a1 = n, s.a2 = r, s.a3 = i, s.value = t(e.getSnapshot(), n, r, i))) : (s = {
		store: e,
		selector: t,
		a1: n,
		a2: r,
		a3: i,
		value: t(e.getSnapshot(), n, r, i)
	}, a.syncHooks.push(s)), s.value;
}
function Ws(e, t, n, r, i) {
	return (0, zs.useSyncExternalStoreWithSelector)(e.subscribe, e.getSnapshot, e.getSnapshot, (e) => t(e, n, r, i));
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/store/Store.mjs
var Gs = class {
	static create(e) {
		return new this(e);
	}
	constructor(e) {
		this.state = e, this.listeners = /* @__PURE__ */ new Set(), this.updateTick = 0;
	}
	subscribe = (e) => (this.listeners.add(e), () => {
		this.listeners.delete(e);
	});
	getSnapshot = () => this.state;
	setState(e) {
		if (this.state === e) return;
		this.state = e, this.updateTick += 1;
		let t = this.updateTick;
		for (let n of this.listeners) {
			if (t !== this.updateTick) return;
			n(e);
		}
	}
	update(e) {
		for (let t in e) if (!Object.is(this.state[t], e[t])) {
			this.setState({
				...this.state,
				...e
			});
			return;
		}
	}
	set(e, t) {
		Object.is(this.state[e], t) || this.setState({
			...this.state,
			[e]: t
		});
	}
	notifyAll() {
		let e = { ...this.state };
		this.setState(e);
	}
	use(e, t, n, r) {
		return Vs(this, e, t, n, r);
	}
}, Ks = class extends Gs {
	constructor(e, t = {}, n) {
		super(e), this.context = t, this.selectors = n;
	}
	useSyncedValue(e, t) {
		_.useDebugValue(e);
		let n = this;
		G(() => {
			n.state[e] !== t && n.set(e, t);
		}, [
			n,
			e,
			t
		]);
	}
	useSyncedValueWithCleanup(e, t) {
		let n = this;
		G(() => (n.state[e] !== t && n.set(e, t), () => {
			n.set(e, void 0);
		}), [
			n,
			e,
			t
		]);
	}
	useSyncedValues(e) {
		let t = this;
		G(() => {
			t.update(e);
		}, [t, ...Object.values(e)]);
	}
	useControlledProp(e, t) {
		_.useDebugValue(e);
		let n = this, r = t !== void 0;
		G(() => {
			r && !Object.is(n.state[e], t) && n.setState({
				...n.state,
				[e]: t
			});
		}, [
			n,
			e,
			t,
			r
		]);
	}
	select(e, t, n, r) {
		let i = this.selectors[e];
		return i(this.state, t, n, r);
	}
	useState(e, t, n, r) {
		return _.useDebugValue(e), Vs(this, this.selectors[e], t, n, r);
	}
	useContextCallback(e, t) {
		_.useDebugValue(e);
		let n = W(t ?? xn);
		this.context[e] = n;
	}
	useStateSetter(e) {
		let t = _.useRef(void 0);
		return t.current === void 0 && (t.current = (t) => {
			this.set(e, t);
		}), t.current;
	}
	observe(e, t) {
		let n;
		n = typeof e == "function" ? e : this.selectors[e];
		let r = n(this.state);
		return t(r, r, this), this.subscribe((e) => {
			let i = n(e);
			if (!Object.is(r, i)) {
				let e = r;
				r = i, t(i, e, this);
			}
		});
	}
}, qs = {
	open: (e) => e.open,
	transitionStatus: (e) => e.transitionStatus,
	domReferenceElement: (e) => e.domReferenceElement,
	referenceElement: (e) => e.positionReference ?? e.referenceElement,
	floatingElement: (e) => e.floatingElement,
	floatingId: (e) => e.floatingId
}, Js = class extends Ks {
	constructor(e) {
		let { syncOnly: t, nested: n, onOpenChange: r, triggerElements: i, ...a } = e;
		super({
			...a,
			positionReference: a.referenceElement,
			domReferenceElement: a.referenceElement
		}, {
			onOpenChange: r,
			dataRef: { current: {} },
			events: Uo(),
			nested: n,
			triggerElements: i
		}, qs), this.syncOnly = t;
	}
	syncOpenEvent = (e, t) => {
		(!e || !this.state.open || t != null && ui(t)) && (this.context.dataRef.current.openEvent = e ? t : void 0);
	};
	dispatchOpenChange = (e, t) => {
		this.syncOpenEvent(e, t.event);
		let n = {
			open: e,
			reason: t.reason,
			nativeEvent: t.event,
			nested: this.context.nested,
			triggerElement: t.trigger
		};
		this.context.events.emit("openchange", n);
	};
	setOpen = (e, t) => {
		this.syncOnly || this.dispatchOpenChange(e, t), this.context.onOpenChange?.(e, t);
	};
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/store.mjs
function Ys(e, t, n = !1) {
	return {
		open: !1,
		openProp: void 0,
		mounted: !1,
		transitionStatus: void 0,
		floatingRootContext: new Js({
			open: !1,
			transitionStatus: void 0,
			floatingElement: null,
			referenceElement: null,
			triggerElements: e,
			floatingId: t,
			syncOnly: !0,
			nested: n,
			onOpenChange: void 0
		}),
		floatingId: t,
		triggerCount: 0,
		preventUnmountingOnClose: !1,
		payload: void 0,
		activeTriggerId: null,
		activeTriggerElement: null,
		openedWithoutTrigger: !1,
		triggerIdProp: void 0,
		popupElement: null,
		positionerElement: null,
		activeTriggerProps: Cn,
		inactiveTriggerProps: Cn,
		popupProps: Cn
	};
}
var Xs = (e) => e.triggerIdProp ?? e.activeTriggerId, Zs = (e) => e.openProp ?? e.open, Qs = (e) => (e.popupElement?.id ?? e.floatingId) || void 0;
function $s(e, t) {
	return t !== void 0 && Zs(e) && Xs(e) === t;
}
function ec(e, t) {
	return $s(e, t) ? !0 : t !== void 0 && Zs(e) && Xs(e) == null && !e.openedWithoutTrigger && e.triggerCount === 1;
}
var tc = {
	open: Zs,
	mounted: (e) => e.mounted,
	transitionStatus: (e) => Zs(e) && !e.mounted ? "starting" : e.transitionStatus,
	floatingRootContext: (e) => e.floatingRootContext,
	triggerCount: (e) => e.triggerCount,
	preventUnmountingOnClose: (e) => e.preventUnmountingOnClose,
	payload: (e) => e.payload,
	activeTriggerId: Xs,
	activeTriggerElement: (e) => e.mounted ? e.activeTriggerElement : null,
	popupId: Qs,
	isTriggerActive: (e, t) => t !== void 0 && Xs(e) === t,
	isOpenedByTrigger: (e, t) => $s(e, t),
	isMountedByTrigger: (e, t) => t !== void 0 && Xs(e) === t && e.mounted,
	triggerProps: (e, t) => t ? e.activeTriggerProps : e.inactiveTriggerProps,
	triggerPopupId: (e, t) => ec(e, t) ? Qs(e) : void 0,
	popupProps: (e) => e.popupProps,
	popupElement: (e) => e.popupElement,
	positionerElement: (e) => e.positionerElement
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/usePopupHandleStore.mjs
function nc(e) {
	let t = _.useCallback((t) => e === void 0 ? xn : e.subscribeStore(t), [e]), n = _.useCallback(() => e === void 0 ? void 0 : e.store, [e]);
	return (0, Rs.useSyncExternalStore)(t, n, () => e?.serverStore);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/floating-ui-react/hooks/useHoverInteractionSharedState.mjs
var rc = class e {
	pointerType = void 0;
	interactedInside = !1;
	handler = void 0;
	blockMouseMove = !0;
	performedPointerEventsMutation = !1;
	pointerEventsScopeElement = null;
	pointerEventsReferenceElement = null;
	pointerEventsFloatingElement = null;
	restTimeoutPending = !1;
	openChangeTimeout = new Z();
	restTimeout = new Z();
	handleCloseOptions = void 0;
	static create() {
		return new e();
	}
	dispose = () => {
		this.openChangeTimeout.clear(), this.restTimeout.clear();
	};
	disposeEffect = () => this.dispose;
}, ic = /* @__PURE__ */ new WeakMap();
function ac(e) {
	if (!e.performedPointerEventsMutation) return;
	let t = e.pointerEventsScopeElement;
	t && ic.get(t) === e && (e.pointerEventsScopeElement?.style.removeProperty("pointer-events"), e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"), e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"), ic.delete(t)), e.performedPointerEventsMutation = !1, e.pointerEventsScopeElement = null, e.pointerEventsReferenceElement = null, e.pointerEventsFloatingElement = null;
}
function oc(e, t) {
	let { scopeElement: n, referenceElement: r, floatingElement: i } = t, a = ic.get(n);
	a && a !== e && ac(a), ac(e), e.performedPointerEventsMutation = !0, e.pointerEventsScopeElement = n, e.pointerEventsReferenceElement = r, e.pointerEventsFloatingElement = i, ic.set(n, e), n.style.pointerEvents = "none", r.style.pointerEvents = "auto", i.style.pointerEvents = "auto";
}
function sc(e) {
	let t = e.context.dataRef.current, n = Lt(() => t.hoverInteractionState ?? rc.create()).current;
	return t.hoverInteractionState ||= n, Hr(t.hoverInteractionState.disposeEffect), t.hoverInteractionState;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/floating-ui-react/hooks/useHoverFloatingInteraction.mjs
function cc(e, t = {}) {
	let { enabled: n = !0, closeDelay: r = 0, nodeId: i } = t, a = e.useState("open"), o = e.useState("floatingElement"), s = e.useState("domReferenceElement"), { dataRef: c } = e.context, l = Jo(), u = qo(), d = sc(e), f = Wr(), p = W(() => Ki(c.current.openEvent?.type, d.interactedInside)), m = W(() => qi(c.current.openEvent?.type)), h = W(() => {
		ac(d);
	});
	G(() => {
		a || (d.pointerType = void 0, d.restTimeoutPending = !1, d.interactedInside = !1, h());
	}, [
		a,
		d,
		h
	]), _.useEffect(() => h, [h]), G(() => {
		if (n && a && d.handleCloseOptions?.blockPointerEvents && m() && _t(s) && o) {
			let e = s, t = o, n = ln(o), r = l?.nodesRef.current.find((e) => e.id === u)?.context?.elements.floating;
			r && (r.style.pointerEvents = "");
			let i = d.pointerEventsScopeElement === t ? null : d.pointerEventsScopeElement, a = r === t ? null : r, c = d.handleCloseOptions?.getScope?.() ?? i ?? a ?? fi(e, "[data-rootownerid]") ?? n.body;
			return oc(d, {
				scopeElement: c,
				referenceElement: e,
				floatingElement: t
			}), () => {
				h();
			};
		}
	}, [
		n,
		a,
		s,
		o,
		d,
		m,
		l,
		u,
		h
	]), _.useEffect(() => {
		if (!n) return;
		function t() {
			return !!(l && u && fo(l.nodesRef.current, u).length > 0);
		}
		function a(t) {
			let n = Wi(r, "close", d.pointerType), i = () => {
				e.setOpen(!1, Ji(Zi, t)), l?.events.emit("floating.closed", t);
			};
			n ? d.openChangeTimeout.start(n, i) : (d.openChangeTimeout.clear(), i());
		}
		function s(e) {
			let t = pi(e);
			Bi(t) ? d.interactedInside = fi(t, "[aria-haspopup]") != null : d.interactedInside = !1;
		}
		function g() {
			d.openChangeTimeout.clear(), f.clear(), l?.events.off("floating.closed", v), h();
		}
		function _(n) {
			if (t() && l) {
				l.events.on("floating.closed", v);
				return;
			}
			if (Ii(n.relatedTarget, e.context.triggerElements)) return;
			let r = c.current.floatingContext?.nodeId ?? i, o = n.relatedTarget;
			l && r && _t(o) && fo(l.nodesRef.current, r, !1).some((e) => Q(e.context?.elements.floating, o)) || (d.handler ? d.handler(n) : (h(), m() && !p() && a(n)));
		}
		function v(n) {
			l && u && !t() && f.start(0, () => {
				l.events.off("floating.closed", v), e.setOpen(!1, Ji(Zi, n)), l.events.emit("floating.closed", n);
			});
		}
		let y = o;
		return ra(y && na(y, "mouseenter", g), y && na(y, "mouseleave", _), y && na(y, "pointerdown", s, !0), () => {
			l?.events.off("floating.closed", v);
		});
	}, [
		n,
		o,
		e,
		c,
		r,
		i,
		m,
		p,
		h,
		d,
		l,
		u,
		f
	]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/floating-ui-react/hooks/useHoverReferenceInteraction.mjs
var lc = { current: null };
function uc(e, t = {}) {
	let { enabled: n = !0, delay: r = 0, handleClose: i = null, mouseOnly: a = !1, restMs: o = 0, move: s = !0, triggerElementRef: c = lc, externalTree: l, isActiveTrigger: u = !0, getHandleCloseContext: d, isClosing: f, shouldOpen: p, guardStaleOpen: m = !1 } = t, { dataRef: h, events: g } = e.context, v = Jo(l), y = sc(e), b = _.useRef(!1), x = ia(i), S = ia(r), C = ia(o), w = ia(n), T = ia(p), E = ia(f), D = W(() => Ki(h.current.openEvent?.type, y.interactedInside)), O = W(() => T.current?.() !== !1), k = W((t, n, r) => {
		let i = e.context.triggerElements;
		if (i.hasElement(n)) return !t || !Q(t, n);
		if (!_t(r)) return !1;
		let a = r;
		return i.hasMatchingElement((e) => Q(e, a)) && (!t || !Q(t, a));
	}), A = W(() => {
		y.handler &&= (ln(e.select("domReferenceElement")).removeEventListener("mousemove", y.handler), void 0);
	}), j = W(() => {
		ac(y);
	});
	return u && (y.handleCloseOptions = i?.__options), _.useEffect(() => A, [A]), _.useEffect(() => {
		if (!n) return;
		function e(e) {
			e.open ? b.current = !1 : (b.current = e.reason === Zi, A(), y.openChangeTimeout.clear(), y.restTimeout.clear(), y.blockMouseMove = !0, y.restTimeoutPending = !1);
		}
		return g.on("openchange", e), () => {
			g.off("openchange", e);
		};
	}, [
		n,
		g,
		y,
		A
	]), _.useEffect(() => {
		if (!n) return;
		function t(t, n = !0) {
			let r = Wi(S.current, "close", y.pointerType);
			r ? y.openChangeTimeout.start(r, () => {
				e.setOpen(!1, Ji(Zi, t)), v?.events.emit("floating.closed", t);
			}) : n && (y.openChangeTimeout.clear(), e.setOpen(!1, Ji(Zi, t)), v?.events.emit("floating.closed", t));
		}
		let r = c.current ?? (u ? e.select("domReferenceElement") : null);
		if (!_t(r)) return;
		function i(t) {
			if (y.openChangeTimeout.clear(), y.blockMouseMove = !1, a && !li(y.pointerType)) return;
			let n = Gi(C.current), r = Wi(S.current, "open", y.pointerType), i = pi(t), o = t.currentTarget ?? null, s = e.select("domReferenceElement"), c = o;
			if (_t(i) && !e.context.triggerElements.hasElement(i)) {
				for (let t of e.context.triggerElements.elements()) if (Q(t, i)) {
					c = t;
					break;
				}
			}
			_t(o) && _t(s) && !e.context.triggerElements.hasElement(o) && Q(o, s) && (c = s);
			let l = c != null && k(s, c, i), u = e.select("open"), d = E.current?.() ?? e.select("transitionStatus") === "ending", f = !u && d && b.current, p = !l && _t(c) && _t(s) && Q(s, c) && f, m = n > 0 && !r, h = l && (u || f) || p, g = !u || l;
			h ? O() && e.setOpen(!0, Ji(Zi, t, c)) : m || (r ? y.openChangeTimeout.start(r, () => {
				g && O() && e.setOpen(!0, Ji(Zi, t, c));
			}) : g && O() && e.setOpen(!0, Ji(Zi, t, c)));
		}
		function o(n) {
			if (D()) {
				j();
				return;
			}
			A();
			let r = ln(e.select("domReferenceElement"));
			y.restTimeout.clear(), y.restTimeoutPending = !1;
			let i = h.current.floatingContext ?? d?.();
			if (!Ii(n.relatedTarget, e.context.triggerElements)) {
				if (x.current && i) {
					e.select("open") || y.openChangeTimeout.clear();
					let a = c.current;
					y.handler = x.current({
						...i,
						tree: v,
						x: n.clientX,
						y: n.clientY,
						onClose() {
							j(), A(), w.current && !D() && a === e.select("domReferenceElement") && t(n, !0);
						}
					}), r.addEventListener("mousemove", y.handler), y.handler(n);
				} else y.pointerType === "touch" && Q(e.select("floatingElement"), n.relatedTarget) || t(n);
			}
		}
		function l(e) {
			Q(r, e.relatedTarget) || (y.openChangeTimeout.clear(), y.restTimeout.clear(), y.restTimeoutPending = !1);
		}
		let f = m ? na(r, "mouseout", l) : void 0;
		return s ? ra(na(r, "mousemove", i, { once: !0 }), na(r, "mouseenter", i), na(r, "mouseleave", o), f) : ra(na(r, "mouseenter", i), na(r, "mouseleave", o), f);
	}, [
		A,
		j,
		h,
		S,
		e,
		n,
		x,
		y,
		u,
		k,
		D,
		a,
		s,
		C,
		c,
		v,
		w,
		d,
		E,
		O,
		m
	]), _.useMemo(() => {
		if (!n) return;
		function t(e) {
			y.pointerType = e.pointerType;
		}
		return {
			onPointerDown: t,
			onPointerEnter: t,
			onMouseMove(t) {
				let { nativeEvent: n } = t, r = t.currentTarget, i = e.select("domReferenceElement"), o = e.select("open"), s = k(i, r, t.target);
				if (a && !li(y.pointerType)) return;
				if (o && s && y.handleCloseOptions?.blockPointerEvents) {
					let t = e.select("floatingElement");
					if (t) {
						let e = y.handleCloseOptions?.getScope?.() ?? r.ownerDocument.body;
						oc(y, {
							scopeElement: e,
							referenceElement: r,
							floatingElement: t
						});
					}
				}
				let c = Gi(C.current);
				if (o && !s || c === 0 || !s && y.restTimeoutPending && t.movementX ** 2 + t.movementY ** 2 < 2) return;
				y.restTimeout.clear();
				function l() {
					if (y.restTimeoutPending = !1, D()) return;
					let t = e.select("open");
					!y.blockMouseMove && (!t || s) && O() && e.setOpen(!0, Ji(Zi, n, r));
				}
				y.pointerType === "touch" ? Lo.flushSync(() => {
					l();
				}) : s && o ? l() : (y.restTimeoutPending = !0, y.restTimeout.start(c, l));
			}
		};
	}, [
		n,
		y,
		D,
		k,
		a,
		e,
		C,
		O
	]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/floating-ui-react/safePolygon.mjs
var dc = .1, fc = dc * dc, pc = .5;
function mc(e, t, n, r, i, a) {
	return r >= t != a >= t && e <= (i - n) * (t - r) / (a - r) + n;
}
function hc(e, t, n, r, i, a, o, s, c, l) {
	let u = !1;
	return mc(e, t, n, r, i, a) && (u = !u), mc(e, t, i, a, o, s) && (u = !u), mc(e, t, o, s, c, l) && (u = !u), mc(e, t, c, l, n, r) && (u = !u), u;
}
function gc(e, t, n) {
	return e >= n.x && e <= n.x + n.width && t >= n.y && t <= n.y + n.height;
}
function _c(e, t, n, r, i, a) {
	return e >= Math.min(n, i) && e <= Math.max(n, i) && t >= Math.min(r, a) && t <= Math.max(r, a);
}
function vc(e = {}) {
	let { blockPointerEvents: t = !1 } = e, n = new Z(), r = ({ x: e, y: t, placement: r, elements: i, onClose: a, nodeId: o, tree: s }) => {
		let c = r?.split("-")[0], l = !1, u = null, d = null, f = typeof performance < "u" ? performance.now() : 0;
		function p(e, t) {
			let n = performance.now(), r = n - f;
			if (u === null || d === null || r === 0) return u = e, d = t, f = n, !1;
			let i = e - u, a = t - d, o = i * i + a * a, s = r * r * fc;
			return u = e, d = t, f = n, o < s;
		}
		function m() {
			n.clear(), a();
		}
		return function(r) {
			n.clear();
			let a = i.domReference, u = i.floating;
			if (!a || !u || c == null || e == null || t == null) return;
			let { clientX: d, clientY: f } = r, h = pi(r), g = r.type === "mouseleave", _ = Q(u, h), v = Q(a, h);
			if (_ && (l = !0, !g)) return;
			if (v && (l = !1, !g)) {
				l = !0;
				return;
			}
			if (g && _t(r.relatedTarget) && Q(u, r.relatedTarget)) return;
			function y() {
				return !!(s && fo(s.nodesRef.current, o).length > 0);
			}
			function b() {
				y() || m();
			}
			if (y()) return;
			let x = a.getBoundingClientRect(), S = u.getBoundingClientRect(), C = e > S.right - S.width / 2, w = t > S.bottom - S.height / 2, T = S.width > x.width, E = S.height > x.height, D = (T ? x : S).left, O = (T ? x : S).right, k = (E ? x : S).top, A = (E ? x : S).bottom;
			if (c === "top" && t >= x.bottom - 1 || c === "bottom" && t <= x.top + 1 || c === "left" && e >= x.right - 1 || c === "right" && e <= x.left + 1) {
				b();
				return;
			}
			let j = !1;
			switch (c) {
				case "top":
					j = _c(d, f, D, x.top + 1, O, S.bottom - 1);
					break;
				case "bottom":
					j = _c(d, f, D, S.top + 1, O, x.bottom - 1);
					break;
				case "left":
					j = _c(d, f, S.right - 1, A, x.left + 1, k);
					break;
				case "right": j = _c(d, f, x.right - 1, A, S.left + 1, k);
			}
			if (j) return;
			if (l && !gc(d, f, x) || !g && p(d, f)) {
				b();
				return;
			}
			let M = !1;
			switch (c) {
				case "top": {
					let n = T ? pc / 2 : pc * 4, r = T || C ? e + n : e - n, i = T ? e - n : C ? e + n : e - n, a = t + pc + 1, o = C || T ? S.bottom - pc : S.top, s = C ? T ? S.bottom - pc : S.top : S.bottom - pc;
					M = hc(d, f, r, a, i, a, S.left, o, S.right, s);
					break;
				}
				case "bottom": {
					let n = T ? pc / 2 : pc * 4, r = T || C ? e + n : e - n, i = T ? e - n : C ? e + n : e - n, a = t - pc, o = C || T ? S.top + pc : S.bottom, s = C ? T ? S.top + pc : S.bottom : S.top + pc;
					M = hc(d, f, r, a, i, a, S.left, o, S.right, s);
					break;
				}
				case "left": {
					let n = E ? pc / 2 : pc * 4, r = E || w ? t + n : t - n, i = E ? t - n : w ? t + n : t - n, a = e + pc + 1, o = w || E ? S.right - pc : S.left, s = w ? E ? S.right - pc : S.left : S.right - pc;
					M = hc(d, f, o, S.top, s, S.bottom, a, r, a, i);
					break;
				}
				case "right": {
					let n = E ? pc / 2 : pc * 4, r = E || w ? t + n : t - n, i = E ? t - n : w ? t + n : t - n, a = e - pc, o = w || E ? S.left + pc : S.right, s = w ? E ? S.left + pc : S.right : S.left + pc;
					M = hc(d, f, a, r, a, i, o, S.top, s, S.bottom);
					break;
				}
			}
			M ? l || n.start(40, b) : b();
		};
	};
	return r.__options = {
		...e,
		blockPointerEvents: t
	}, r;
}
// node_modules/.pnpm/@floating-ui+core@1.8.0/node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function yc(e, t, n) {
	let { reference: r, floating: i } = e, a = Ta(t), o = Ea(t), s = wa(o), c = xa(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
	switch (c) {
		case "top":
			p = {
				x: u,
				y: r.y - i.height
			};
			break;
		case "bottom":
			p = {
				x: u,
				y: r.y + r.height
			};
			break;
		case "right":
			p = {
				x: r.x + r.width,
				y: d
			};
			break;
		case "left":
			p = {
				x: r.x - i.width,
				y: d
			};
			break;
		default: p = {
			x: r.x,
			y: r.y
		};
	}
	let m = Sa(t);
	return m && (p[o] += f * (m === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function bc(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = ba(t, e), p = Ra(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = za(await i.getClippingRect({
		element: await (i.isElement == null ? void 0 : i.isElement(m)) ?? !0 ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)),
		boundary: c,
		rootBoundary: l,
		strategy: s
	})), g = u === "floating" ? {
		x: n,
		y: r,
		width: a.floating.width,
		height: a.floating.height
	} : a.reference, _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), v = await (i.isElement == null ? void 0 : i.isElement(_)) && await (i.getScale == null ? void 0 : i.getScale(_)) || {
		x: 1,
		y: 1
	}, y = za(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: o,
		rect: g,
		offsetParent: _,
		strategy: s
	}) : g);
	return {
		top: (h.top - y.top + p.top) / v.y,
		bottom: (y.bottom - h.bottom + p.bottom) / v.y,
		left: (h.left - y.left + p.left) / v.x,
		right: (y.right - h.right + p.right) / v.x
	};
}
var xc = 50, Sc = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: bc
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = yc(l, r, c), f = r, p = 0, m = {};
	for (let n = 0; n < a.length; n++) {
		let h = a[n];
		if (!h) continue;
		let { name: g, fn: _ } = h, { x: v, y, data: b, reset: x } = await _({
			x: u,
			y: d,
			initialPlacement: r,
			placement: f,
			strategy: i,
			middlewareData: m,
			rects: l,
			platform: s,
			elements: {
				reference: e,
				floating: t
			}
		});
		u = v ?? u, d = y ?? d, m[g] = {
			...m[g],
			...b
		}, x && p < xc && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = yc(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, Cc = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = ba(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = xa(r), _ = Ta(o), v = xa(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [Ia(o)] : Oa(o)), x = p !== "none";
			!d && x && b.push(...Fa(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], T = i.flip?.overflows || [];
			if (l && w.push(C[g]), u) {
				let e = Da(r, a, y);
				w.push(C[e[0]], C[e[1]]);
			}
			if (T = [...T, {
				placement: r,
				overflows: w
			}], !w.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (u !== "alignment" || _ === Ta(t) || T.every((e) => Ta(e.placement) !== _ || e.overflows[0] > 0))) return {
					data: {
						index: e,
						overflows: T
					},
					reset: { placement: t }
				};
				let n = T.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (!n) switch (f) {
					case "bestFit": {
						let e = T.filter((e) => {
							if (x) {
								let t = Ta(e.placement);
								return t === _ || t === "y";
							}
							return !0;
						}).map((e) => [e.placement, e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]?.[0];
						e && (n = e);
						break;
					}
					case "initialPlacement": n = o;
				}
				if (r !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
}, wc = /*#__PURE__*/ new Set(["left", "top"]);
async function Tc(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = xa(n), s = Sa(n), c = Ta(n) === "y", l = wc.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = ba(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
		mainAxis: d,
		crossAxis: 0,
		alignmentAxis: null
	} : {
		mainAxis: d.mainAxis || 0,
		crossAxis: d.crossAxis || 0,
		alignmentAxis: d.alignmentAxis
	};
	return s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var Ec = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await Tc(t, e);
			return a === o.offset?.placement && (n = o.arrow) != null && n.alignmentOffset ? {} : {
				x: r + s.x,
				y: i + s.y,
				data: {
					...s,
					placement: a
				}
			};
		}
	};
}, Dc = function(e) {
	return e === void 0 && (e = {}), {
		name: "shift",
		options: e,
		async fn(t) {
			let { x: n, y: r, placement: i, platform: a } = t, { mainAxis: o = !0, crossAxis: s = !1, limiter: c = { fn: (e) => {
				let { x: t, y: n } = e;
				return {
					x: t,
					y: n
				};
			} }, ...l } = ba(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = Ta(i), p = Ca(f), m = u[p], h = u[f], g = (e, t) => ya(t + d[e === "y" ? "top" : "left"], t, t - d[e === "y" ? "bottom" : "right"]);
			o && (m = g(p, m)), s && (h = g(f, h));
			let _ = c.fn({
				...t,
				[p]: m,
				[f]: h
			});
			return {
				..._,
				data: {
					x: _.x - n,
					y: _.y - r,
					enabled: {
						[p]: o,
						[f]: s
					}
				}
			};
		}
	};
}, Oc = function(e) {
	return e === void 0 && (e = {}), {
		options: e,
		fn(t) {
			let { x: n, y: r, placement: i, rects: a, middlewareData: o } = t, { offset: s = 0, mainAxis: c = !0, crossAxis: l = !0 } = ba(e, t), u = {
				x: n,
				y: r
			}, d = Ta(i), f = Ca(d), p = u[f], m = u[d], h = ba(s, t), g = typeof h == "number" ? {
				mainAxis: h,
				crossAxis: 0
			} : {
				mainAxis: h.mainAxis ?? 0,
				crossAxis: h.crossAxis ?? 0
			};
			if (c) {
				let e = f === "y" ? "height" : "width", t = a.reference[f] - a.floating[e] + g.mainAxis, n = a.reference[f] + a.reference[e] - g.mainAxis;
				p < t ? p = t : p > n && (p = n);
			}
			if (l) {
				let e = f === "y" ? "width" : "height", t = wc.has(xa(i)), n = a.reference[d] - a.floating[e] + (t && o.offset?.[d] || 0) + (t ? 0 : g.crossAxis), r = a.reference[d] + a.reference[e] + (t ? 0 : o.offset?.[d] || 0) - (t ? g.crossAxis : 0);
				m < n ? m = n : m > r && (m = r);
			}
			return {
				[f]: p,
				[d]: m
			};
		}
	};
}, kc = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			let { placement: n, rects: r, platform: i, elements: a } = t, { apply: o = () => {}, ...s } = ba(e, t), c = await i.detectOverflow(t, s), l = xa(n), u = Sa(n), d = Ta(n) === "y", { width: f, height: p } = r.floating, m, h;
			l === "top" || l === "bottom" ? (m = l, h = u === (await (i.isRTL == null ? void 0 : i.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (h = l, m = u === "end" ? "top" : "bottom");
			let g = p - c.top - c.bottom, _ = f - c.left - c.right, v = pa(p - c[m], g), y = pa(f - c[h], _), b = t.middlewareData.shift, x = !b, S = v, C = y;
			b != null && b.enabled.x && (C = _), b != null && b.enabled.y && (S = g), x && !u && (d ? C = f - 2 * ma(c.left, c.right) : S = p - 2 * ma(c.top, c.bottom)), await o({
				...t,
				availableWidth: C,
				availableHeight: S
			});
			let w = await i.getDimensions(a.floating);
			return f !== w.width || p !== w.height ? { reset: { rects: !0 } } : {};
		}
	};
};
// node_modules/.pnpm/@floating-ui+dom@1.8.0/node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function Ac(e) {
	let t = U(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = vt(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = ha(n) !== a || ha(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function jc(e) {
	return _t(e) ? e : e.contextElement;
}
function Mc(e) {
	let t = jc(e);
	if (!vt(t)) return _a(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = Ac(t), o = (a ? ha(n.width) : n.width) / r, s = (a ? ha(n.height) : n.height) / i;
	return o && Number.isFinite(o) || (o = 1), s && Number.isFinite(s) || (s = 1), {
		x: o,
		y: s
	};
}
var Nc = /*#__PURE__*/ _a(0);
function Pc(e) {
	let t = mt(e);
	return !Ot() || !t.visualViewport ? Nc : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function Fc(e, t, n) {
	return t === void 0 && (t = !1), !!n && t && n === mt(e);
}
function Ic(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = jc(e), o = _a(1);
	t && (r ? _t(r) && (o = Mc(r)) : o = Mc(e));
	let s = Fc(a, n, r) ? Pc(a) : _a(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = mt(a), t = _t(r) ? mt(r) : r, n = e, i = Pt(n);
		for (; i && t !== n;) {
			let e = Mc(i), t = i.getBoundingClientRect(), r = U(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = mt(i), i = Pt(n);
		}
	}
	return za({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function Lc(e, t) {
	let n = At(e).scrollLeft;
	return t ? t.left + n : Ic(ht(e)).left + n;
}
function Rc(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - Lc(e, n),
		y: n.top + t.scrollTop
	};
}
function zc(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = ht(r), s = t ? xt(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = _a(1), u = _a(0), d = vt(r);
	if ((d || !a) && ((pt(r) !== "body" || bt(o)) && (c = At(r)), d)) {
		let e = Ic(r);
		l = Mc(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? Rc(o, c) : _a(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function Bc(e) {
	return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Vc(e) {
	let t = At(e), n = e.ownerDocument.body, r = ma(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = ma(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + Lc(e), o = -t.scrollTop;
	return U(n).direction === "rtl" && (a += ma(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var Hc = 25;
function Uc(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = mt(e), a = ht(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !Ot() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	if (Lc(a) <= 0) {
		let e = a.ownerDocument, t = e.body, n = getComputedStyle(t), r = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, i = Math.abs(a.clientWidth - t.clientWidth - r), o = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? i / 2 : i;
		o <= Hc && (s -= o);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function Wc(e, t) {
	let n = Ic(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = Mc(e);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function Gc(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = Uc(e, n, t);
	else if (t === "document") r = Vc(ht(e));
	else if (_t(t)) r = Wc(t, n);
	else {
		let n = Pc(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return za(r);
}
function Kc(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = Nt(e, [], !1).filter((e) => _t(e) && pt(e) !== "body"), i = null, a = U(e).position === "fixed", o = a ? jt(e) : e;
	for (; _t(o) && !kt(o);) {
		let e = U(o), t = Et(o), n = i ? i.position : a ? "fixed" : "";
		!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, o = jt(o);
	}
	return t.set(e, r), r;
}
function qc(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? xt(t) ? [] : Kc(t, this._c) : [].concat(n), r], o = Gc(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = Gc(t, a[e], i);
		s = ma(n.top, s), c = pa(n.right, c), l = pa(n.bottom, l), u = ma(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function Jc(e) {
	let { width: t, height: n } = Ac(e);
	return {
		width: t,
		height: n
	};
}
function Yc(e, t, n) {
	let r = vt(t), i = ht(t), a = n === "fixed", o = Ic(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = _a(0);
	if ((r || !a) && ((pt(t) !== "body" || bt(i)) && (s = At(t)), r)) {
		let e = Ic(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	}
	!r && i && (c.x = Lc(i));
	let l = i && !r && !a ? Rc(i, s) : _a(0);
	return {
		x: o.left + s.scrollLeft - c.x - l.x,
		y: o.top + s.scrollTop - c.y - l.y,
		width: o.width,
		height: o.height
	};
}
function Xc(e) {
	return U(e).position === "static";
}
function Zc(e, t) {
	if (!vt(e) || U(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return ht(e) === n && (n = n.ownerDocument.body), n;
}
function Qc(e, t) {
	let n = mt(e);
	if (xt(e)) return n;
	if (!vt(e)) {
		let t = jt(e);
		for (; t && !kt(t);) {
			if (_t(t) && !Xc(t)) return t;
			t = jt(t);
		}
		return n;
	}
	let r = Zc(e, t);
	for (; r && H(r) && Xc(r);) r = Zc(r, t);
	return r && kt(r) && Xc(r) && !Et(r) ? n : r || Dt(e) || n;
}
var $c = async function(e) {
	let t = this.getOffsetParent || Qc, n = this.getDimensions, r = await n(e.floating);
	return {
		reference: Yc(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: r.width,
			height: r.height
		}
	};
};
function el(e) {
	return U(e).direction === "rtl";
}
var tl = {
	convertOffsetParentRelativeRectToViewportRelativeRect: zc,
	getDocumentElement: ht,
	getClippingRect: qc,
	getOffsetParent: Qc,
	getElementRects: $c,
	getClientRects: Bc,
	getDimensions: Jc,
	getScale: Mc,
	isElement: _t,
	isRTL: el
};
function nl(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function rl(e, t, n) {
	let r = null, i, a = ht(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = ga(d), h = ga(a.clientWidth - (u + f)), g = ga(a.clientHeight - (d + p)), _ = ga(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: ma(0, pa(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!nl(l, e.getBoundingClientRect())) return s();
			if (n !== c) {
				if (!y) return s();
				n ? s(!1, n) : i = setTimeout(() => {
					s(!1, 1e-7);
				}, 1e3);
			}
			y = !1;
		}
		try {
			r = new IntersectionObserver(b, {
				...v,
				root: a.ownerDocument
			});
		} catch {
			r = new IntersectionObserver(b, v);
		}
		r.observe(e);
	}
	let c = mt(e), l = () => s(n);
	return c.addEventListener("resize", l), s(!0), () => {
		c.removeEventListener("resize", l), o();
	};
}
function il(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = jc(e), u = i || a ? [...l ? Nt(l) : [], ...t ? Nt(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? rl(l, n, a) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? Ic(e) : null;
	c && g();
	function g() {
		let t = Ic(e);
		h && !nl(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var al = Ec, ol = Dc, sl = Cc, cl = kc, ll = Oc, ul = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...tl,
		...i.platform,
		_c: r
	};
	return Sc(e, t, {
		...i,
		platform: a
	});
}, dl = typeof document < "u" ? _.useLayoutEffect : function() {};
function fl(e, t) {
	if (e === t) return !0;
	if (typeof e != typeof t) return !1;
	if (typeof e == "function" && e.toString() === t.toString()) return !0;
	let n, r, i;
	if (e && t && typeof e == "object") {
		if (Array.isArray(e)) {
			if (n = e.length, n !== t.length) return !1;
			for (r = n; r-- !== 0;) if (!fl(e[r], t[r])) return !1;
			return !0;
		}
		if (i = Object.keys(e), n = i.length, n !== Object.keys(t).length) return !1;
		for (r = n; r-- !== 0;) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
		for (r = n; r-- !== 0;) {
			let n = i[r];
			if (!(n === "_owner" && e.$$typeof) && !fl(e[n], t[n])) return !1;
		}
		return !0;
	}
	return e !== e && t !== t;
}
function pl(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function ml(e, t) {
	let n = pl(e);
	return Math.round(t * n) / n;
}
function hl(e) {
	let t = _.useRef(e);
	return dl(() => {
		t.current = e;
	}), t;
}
function gl(e) {
	e === void 0 && (e = {});
	let { placement: t = "bottom", strategy: n = "absolute", middleware: r = [], platform: i, elements: { reference: a, floating: o } = {}, transform: s = !0, whileElementsMounted: c, open: l } = e, [u, d] = _.useState({
		x: 0,
		y: 0,
		strategy: n,
		placement: t,
		middlewareData: {},
		isPositioned: !1
	}), [f, p] = _.useState(r);
	fl(f, r) || p(r);
	let [m, h] = _.useState(null), [g, v] = _.useState(null), y = _.useCallback((e) => {
		e !== C.current && (C.current = e, h(e));
	}, []), b = _.useCallback((e) => {
		e !== w.current && (w.current = e, v(e));
	}, []), x = a || m, S = o || g, C = _.useRef(null), w = _.useRef(null), T = _.useRef(u), E = c != null, D = hl(c), O = hl(i), k = hl(l), A = _.useCallback(() => {
		if (!C.current || !w.current) return;
		let e = {
			placement: t,
			strategy: n,
			middleware: f
		};
		O.current && (e.platform = O.current), ul(C.current, w.current, e).then((e) => {
			let t = {
				...e,
				isPositioned: k.current !== !1
			};
			j.current && !fl(T.current, t) && (T.current = t, Lo.flushSync(() => {
				d(t);
			}));
		});
	}, [
		f,
		t,
		n,
		O,
		k
	]);
	dl(() => {
		l === !1 && T.current.isPositioned && (T.current.isPositioned = !1, d((e) => ({
			...e,
			isPositioned: !1
		})));
	}, [l]);
	let j = _.useRef(!1);
	dl(() => (j.current = !0, () => {
		j.current = !1;
	}), []), dl(() => {
		if (x && (C.current = x), S && (w.current = S), x && S) {
			if (D.current) return D.current(x, S, A);
			A();
		}
	}, [
		x,
		S,
		A,
		D,
		E
	]);
	let M = _.useMemo(() => ({
		reference: C,
		floating: w,
		setReference: y,
		setFloating: b
	}), [y, b]), N = _.useMemo(() => ({
		reference: x,
		floating: S
	}), [x, S]), P = _.useMemo(() => {
		let e = {
			position: n,
			left: 0,
			top: 0
		};
		if (!N.floating) return e;
		let t = ml(N.floating, u.x), r = ml(N.floating, u.y);
		return s ? {
			...e,
			transform: "translate(" + t + "px, " + r + "px)",
			...pl(N.floating) >= 1.5 && { willChange: "transform" }
		} : {
			position: n,
			left: t,
			top: r
		};
	}, [
		n,
		s,
		N.floating,
		u.x,
		u.y
	]);
	return _.useMemo(() => ({
		...u,
		update: A,
		refs: M,
		elements: N,
		floatingStyles: P
	}), [
		u,
		A,
		M,
		N,
		P
	]);
}
var _l = (e, t) => {
	let n = al(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, vl = (e, t) => {
	let n = ol(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, yl = (e, t) => ({
	fn: ll(e).fn,
	options: [e, t]
}), bl = (e, t) => {
	let n = sl(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, xl = (e, t) => {
	let n = cl(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Sl = /*#__PURE__*/ _.createContext(void 0);
function Cl(e) {
	let t = _.useContext(Sl);
	if (t === void 0 && !e) throw Error(an(47));
	return t;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/store/PopoverStore.mjs
var wl = {
	...tc,
	disabled: (e) => e.disabled,
	instantType: (e) => e.instantType === "trigger-change" && !tc.open(e) ? void 0 : e.instantType,
	openMethod: (e) => e.openMethod,
	openChangeReason: (e) => e.openChangeReason,
	isPressOpenedByTrigger: (e, t) => e.openChangeReason === "trigger-press" && tc.isOpenedByTrigger(e, t),
	isTouchPressOpen: (e, t) => t && e.openMethod === "touch" && e.openChangeReason === "trigger-press",
	hasTriggerFocusGuards: (e, t) => tc.isOpenedByTrigger(e, t) && !e.focusManagerModal,
	modal: (e) => e.modal,
	titleElementId: (e) => e.titleElementId,
	descriptionElementId: (e) => e.descriptionElementId,
	openOnHover: (e) => e.openOnHover,
	closeDelay: (e) => e.closeDelay,
	adaptiveOrigin: (e) => e.adaptiveOrigin
}, Tl = class extends Ks {
	constructor(e, t, n) {
		let r = new Ns();
		super(El(e, r, t, n), Dl(r), wl);
	}
	setOpen = (e, t) => {
		let n = t.reason === Zi, r = t.reason === "trigger-press" && t.event.detail === 0, i = !e && (t.reason === "escape-key" || t.reason == null), a = Ds(t), o = this.select("activeTriggerId");
		if (!e && t.reason === "close-press" && t.trigger == null && o != null && (t.trigger = this.context.triggerElements.getById(o) ?? this.select("activeTriggerElement") ?? void 0), this.context.onOpenChange?.(e, t), t.isCanceled) return;
		this.state.floatingRootContext.dispatchOpenChange(e, t);
		let s = () => {
			let n = Es(this.state, e, t.trigger, a());
			n.openChangeReason = t.reason, this.update(n);
		};
		n ? (this.context.stickIfOpen = !0, this.context.stickIfOpenTimeout.start(500, () => {
			this.context.stickIfOpen = !1;
		}), Lo.flushSync(s)) : s();
		let c;
		r ? c = "click" : i ? c = "dismiss" : t.reason === "focus-out" && (c = "focus"), this.set("instantType", c);
	};
};
function El(e, t, n, r = !1) {
	let i = {
		...Ys(t, n, r),
		disabled: !1,
		modal: !1,
		focusManagerModal: !1,
		instantType: void 0,
		openMethod: null,
		openChangeReason: null,
		titleElementId: void 0,
		descriptionElementId: void 0,
		openOnHover: !1,
		closeDelay: 0,
		adaptiveOrigin: void 0,
		...e
	};
	return i.open && e?.mounted === void 0 && (i.mounted = !0), i;
}
function Dl(e) {
	return {
		popupRef: /*#__PURE__*/ _.createRef(),
		onOpenChange: void 0,
		onOpenChangeComplete: void 0,
		triggerFocusTargetRef: /*#__PURE__*/ _.createRef(),
		beforeTriggerFocusGuardRef: /*#__PURE__*/ _.createRef(),
		beforeContentFocusGuardRef: /*#__PURE__*/ _.createRef(),
		stickIfOpenTimeout: new Z(),
		stickIfOpen: !0,
		triggerElements: e
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/root/PopoverRoot.mjs
var Ol = zr(function({ props: e }) {
	let { children: t, open: n, defaultOpen: r = !1, onOpenChange: i, onOpenChangeComplete: a, modal: o = !1, handle: s, triggerId: c, defaultTriggerId: l = null } = e, u = Al(s, {
		modal: o,
		open: r,
		openProp: n,
		activeTriggerId: l,
		triggerIdProp: c
	});
	u.useControlledProp("openProp", n), u.useControlledProp("triggerIdProp", c);
	let d = u.useState("open"), f = u.useState("mounted"), p = u.useState("payload");
	u.useContextCallback("onOpenChange", i), u.useContextCallback("onOpenChangeComplete", a), Ms(u, d), ks(u);
	let { forceUnmount: m } = As(d, u, () => {
		u.context.stickIfOpen = !0, u.set("openChangeReason", null);
	});
	u.useSyncedValues({ modal: o }), _.useEffect(() => {
		d || u.context.stickIfOpenTimeout.clear();
	}, [u, d]), _.useImperativeHandle(e.actionsRef, () => ({
		unmount: m,
		close: () => u.setOpen(!1, Ji(ta))
	}), [m, u]);
	let h = d || f || s != null;
	return /*#__PURE__*/ (0, X.jsxs)(Sl.Provider, {
		value: u,
		children: [
			s && /*#__PURE__*/ (0, X.jsx)(Cs, {
				handle: s,
				store: u
			}),
			h && /*#__PURE__*/ (0, X.jsx)(jl, {
				store: u,
				modal: o
			}),
			typeof t == "function" ? t({ payload: p }) : t
		]
	});
});
function kl(e) {
	return Cl(!0) ? /*#__PURE__*/ (0, X.jsx)(Ol, { props: e }) : /*#__PURE__*/ (0, X.jsx)(Zo, { children: /*#__PURE__*/ (0, X.jsx)(Ol, { props: e }) });
}
function Al(e, t) {
	let n = Ss((e, n) => new Tl(t, e, n));
	return _.useEffect(() => n.context.stickIfOpenTimeout.disposeEffect(), [n]), n;
}
function jl({ store: e, modal: t }) {
	let n = ds(e.useState("floatingRootContext"), { outsidePressEvent: {
		mouse: t === "trap-focus" ? "sloppy" : "intentional",
		touch: "sloppy"
	} }), r = n.reference, i = n.floating;
	return js(e, {
		activeTriggerProps: r,
		inactiveTriggerProps: r,
		popupProps: i
	}), null;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/useBaseUiId.mjs
function Ml(e) {
	return Mo(e, "base-ui");
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/useTriggerFocusGuards.mjs
function Nl(e, t) {
	function n(n, r, i) {
		let a = n.currentTarget;
		Lo.flushSync(() => {
			e.setOpen(!1, Ji($i, n.nativeEvent, a));
		}), so(a.isConnected ? a : t.current, r, i)?.focus();
	}
	function r(t) {
		n(t, -1, e.select("positionerElement"));
	}
	function i(t) {
		let r = e.select("positionerElement");
		r && co(t, r) ? e.context.beforeContentFocusGuardRef.current?.focus() : n(t, 1, r);
	}
	return {
		handlePreFocusGuardFocus: r,
		handleFocusTargetFocus: i
	};
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useEnhancedClickHandler.mjs
function Pl(e) {
	let t = _.useRef(""), n = _.useCallback((n) => {
		n.defaultPrevented || (t.current = n.pointerType, e(n, n.pointerType));
	}, [e]);
	return {
		onClick: _.useCallback((n) => {
			n.detail === 0 ? e(n, "keyboard") : ("pointerType" in n ? e(n, n.pointerType) : e(n, t.current), t.current = "");
		}, [e]),
		onPointerDown: n
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/useOpenInteractionType.mjs
function Fl(e, t) {
	let { onClick: n, onPointerDown: r } = Pl(W((n, r) => {
		(typeof e == "function" ? e() : e) || t(r || (Zr ? "touch" : ""));
	}));
	return _.useMemo(() => ({
		onClick: n,
		onPointerDown: r
	}), [n, r]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/trigger/PopoverTrigger.mjs
var Il = Br(function(e, t) {
	let { render: n, className: r, style: i, disabled: a = !1, nativeButton: o = !0, handle: s, payload: c, openOnHover: l = !1, delay: u = 300, closeDelay: d = 0, id: f, ...p } = e, m = Cl(!0), h = nc(s) ?? m;
	if (!h) throw Error(an(74));
	let g = Ml(f), v = h.useState("isTriggerActive", g), y = h.useState("floatingRootContext"), b = h.useState("isOpenedByTrigger", g), x = h.useState("triggerPopupId", g), S = _.useRef(null), { registerTrigger: C, isMountedByThisTrigger: w } = Os(g, S, h, {
		payload: c,
		disabled: a,
		openOnHover: l,
		closeDelay: d
	}), T = h.useState("isPressOpenedByTrigger", g), E = h.useState("isTouchPressOpen", l), D = h.useState("hasTriggerFocusGuards", g), O = uc(y, {
		enabled: !a && l && !E,
		mouseOnly: !0,
		move: !1,
		handleClose: vc(),
		restMs: u,
		delay: { close: d },
		triggerElementRef: S,
		isActiveTrigger: v,
		isClosing: () => h.select("transitionStatus") === "ending"
	}), k = cs(y, { stickIfOpen: W(() => h.context.stickIfOpen) }), A = Fl(() => h.select("open"), (e) => {
		h.set("openMethod", e);
	}), j = h.useState("triggerProps", w), { getButtonProps: M, buttonRef: N } = dn({
		disabled: a,
		native: o
	}), P = { open(e) {
		return T ? Mi.open(e) : ji.open(e);
	} }, { handlePreFocusGuardFocus: F, handleFocusTargetFocus: ee } = Nl(h, S), te = Dn("button", e, {
		state: {
			disabled: a,
			open: b
		},
		ref: [
			N,
			t,
			C,
			S
		],
		props: [
			k.reference,
			O,
			j,
			A,
			{
				[Po]: "",
				id: g,
				"aria-haspopup": "dialog",
				"aria-expanded": b,
				"aria-controls": x
			},
			p,
			M
		],
		stateAttributesMapping: P
	}), ne = /*#__PURE__*/ (0, X.jsx)(_.Fragment, { children: te }, g);
	return D ? /*#__PURE__*/ (0, X.jsxs)(_.Fragment, { children: [
		/*#__PURE__*/ (0, X.jsx)(fa, {
			ref: h.context.beforeTriggerFocusGuardRef,
			onFocus: F
		}),
		ne,
		/*#__PURE__*/ (0, X.jsx)(fa, {
			ref: h.context.triggerFocusTargetRef,
			onFocus: ee
		})
	] }) : ne;
}), Ll = /*#__PURE__*/ _.createContext(void 0);
function Rl() {
	let e = _.useContext(Ll);
	if (e === void 0) throw Error(an(45));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/portal/PopoverPortal.mjs
var zl = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { keepMounted: n = !1, ...r } = e;
	return Cl().useState("mounted") || n ? /*#__PURE__*/ (0, X.jsx)(Ll.Provider, {
		value: n,
		children: /*#__PURE__*/ (0, X.jsx)(Ho, {
			ref: t,
			...r
		})
	}) : null;
});
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/inertValue.mjs
function Bl(e) {
	return q(19) ? e : e ? "true" : void 0;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/positioner/PopoverPositionerContext.mjs
var Vl = /*#__PURE__*/ _.createContext(void 0);
function Hl() {
	let e = _.useContext(Vl);
	if (!e) throw Error(an(46));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/floating-ui-react/hooks/useFloating.mjs
function Ul(e) {
	let { nodeId: t, externalTree: n, rootContext: r } = e, i = r.useState("referenceElement"), a = r.useState("floatingElement"), o = r.useState("domReferenceElement"), s = r.useState("open"), c = r.useState("floatingId"), [l, u] = _.useState(null), d = _.useRef(null), f = Jo(n), p = _.useMemo(() => ({
		reference: i,
		floating: a,
		domReference: o
	}), [
		i,
		a,
		o
	]), m = gl({
		...e,
		elements: {
			...p,
			...l && { reference: l }
		}
	}), h = _.useCallback((e) => {
		let t = _t(e) ? {
			getBoundingClientRect: () => e.getBoundingClientRect(),
			getClientRects: () => e.getClientRects(),
			contextElement: e
		} : e;
		u(t), m.refs.setReference(t);
	}, [m.refs]), g = _.useMemo(() => ({
		...m.refs,
		setPositionReference: h,
		domReference: d
	}), [m.refs, h]), v = _.useMemo(() => ({
		...m.elements,
		domReference: o
	}), [m.elements, o]), y = _.useMemo(() => ({
		...m,
		dataRef: r.context.dataRef,
		open: s,
		onOpenChange: r.setOpen,
		events: r.context.events,
		floatingId: c,
		refs: g,
		elements: v,
		nodeId: t,
		rootStore: r
	}), [
		m,
		g,
		v,
		t,
		r,
		s,
		c
	]);
	return G(() => {
		o && (d.current = o);
	}, [o]), G(() => {
		r.context.dataRef.current.floatingContext = y;
		let e = f?.nodesRef.current.find((e) => e.id === t);
		e && (e.context = y);
	}), _.useMemo(() => ({
		...m,
		context: y,
		refs: g,
		elements: v,
		rootStore: r
	}), [
		m,
		g,
		v,
		y,
		r
	]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/direction-context/DirectionContext.mjs
var Wl = /*#__PURE__*/ _.createContext(void 0);
function Gl() {
	return _.useContext(Wl)?.direction ?? "ltr";
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/floating-ui-react/middleware/arrow.mjs
var Kl = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0 } = ba(e, t) || {};
		if (l == null) return {};
		let d = Ra(u), f = {
			x: n,
			y: r
		}, p = Ea(i), m = wa(p), h = await o.getDimensions(l), g = p === "y", _ = g ? "top" : "left", v = g ? "bottom" : "right", y = g ? "clientHeight" : "clientWidth", b = a.reference[m] + a.reference[p] - f[p] - a.floating[m], x = f[p] - a.reference[p], S = s.floating[y] || a.floating[m], C = b / 2 - x / 2, w = S / 2 - h[m] / 2 - 1, T = Math.min(d[_], w), E = Math.min(d[v], w), D = T, O = S - h[m] - E, k = S / 2 - h[m] / 2 + C, A = ya(D, k, O), j = !c.arrow && Sa(i) != null && k !== A && a.reference[m] / 2 - (k < D ? T : E) - h[m] / 2 < 0, M = j ? k < D ? k - D : k - O : 0;
		return {
			[p]: f[p] + M,
			data: {
				[p]: A,
				centerOffset: k - A - M,
				...j && { alignmentOffset: M }
			},
			reset: j
		};
	}
}), ql = (e, t) => {
	let { name: n, fn: r } = Kl(e);
	return {
		name: n,
		fn: r,
		options: [e, t]
	};
}, Jl = {
	name: "hide",
	async fn(e) {
		let { width: t, height: n, x: r, y: i } = e.rects.reference, a = t === 0 && n === 0 && r === 0 && i === 0, o = await e.platform.detectOverflow(e, { elementContext: "reference" });
		return { data: { referenceHidden: o.top - n >= 0 || o.right - t >= 0 || o.bottom - n >= 0 || o.left - t >= 0 || a } };
	}
}, Yl = {
	sideX: "left",
	sideY: "top"
}, Xl = "--available-width", Zl = "--available-height", Ql = "--anchor-width", $l = "--anchor-height", eu = "--transform-origin", tu = Xl, nu = Zl;
function ru(e, t, n) {
	let r = e === "inline-start" || e === "inline-end";
	return {
		top: "top",
		right: r ? n ? "inline-start" : "inline-end" : "right",
		bottom: "bottom",
		left: r ? n ? "inline-end" : "inline-start" : "left"
	}[t];
}
function iu(e, t, n) {
	let { rects: r, placement: i } = e;
	return {
		side: ru(t, xa(i), n),
		align: Sa(i) || "center",
		anchor: {
			width: r.reference.width,
			height: r.reference.height
		},
		positioner: {
			width: r.floating.width,
			height: r.floating.height
		}
	};
}
function au(e) {
	return ou(e, Ul);
}
function ou(e, t) {
	let { anchor: n, positionMethod: r = "absolute", side: i = "bottom", sideOffset: a = 0, align: o = "center", alignOffset: s = 0, collisionBoundary: c, collisionPadding: l = 5, sticky: u = !1, arrowPadding: d = 5, disableAnchorTracking: f = !1, inline: p, keepMounted: m = !1, floatingRootContext: h, mounted: g, collisionAvoidance: v, shift: y, nodeId: b, adaptiveOrigin: x, lazyFlip: S = !1, externalTree: C } = e, w = v.side || "flip", T = v.align || "flip", E = v.fallbackAxisSide || "end", D = y?.crossAxis ?? !1, O = y?.rootBoundary, k = typeof n == "function" ? n : void 0, A = W(k), j = k ? A : n, M = ia(n), N = ia(g), P = Gl() === "rtl", [F, ee] = _.useState(null);
	!g && F !== null && ee(null);
	let te = S === "placement", ne = F ? xa(F) : null, I = F && te ? Sa(F) || "center" : null, re = ne || {
		top: "top",
		right: "right",
		bottom: "bottom",
		left: "left",
		"inline-end": P ? "left" : "right",
		"inline-start": P ? "right" : "left"
	}[i], L = I || o, ie = L === "center" ? re : `${re}-${L}`, ae = l;
	typeof ae == "number" ? ae = {
		top: ae,
		right: ae,
		bottom: ae,
		left: ae
	} : ae &&= {
		top: ae.top || 0,
		right: ae.right || 0,
		bottom: ae.bottom || 0,
		left: ae.left || 0
	};
	let oe = +(i === "bottom"), se = +(i === "top"), R = +(i === "right"), ce = +(i === "left"), le = {
		boundary: c === "clipping-ancestors" ? "clippingAncestors" : c,
		padding: ae
	}, ue = _.useRef(null), de = ia(a), z = ia(s), fe = typeof a == "function" ? 0 : a, pe = typeof s == "function" ? 0 : s, me = [];
	p && me.push(p), me.push(_l((e) => {
		let t = iu(e, i, P), n = typeof de.current == "function" ? de.current(t) : de.current, r = typeof z.current == "function" ? z.current(t) : z.current;
		return {
			mainAxis: n,
			crossAxis: r,
			alignmentAxis: r
		};
	}, [
		fe,
		pe,
		P,
		i
	]));
	let he = T === "none" && w !== "shift", ge = !he && (u || D || w === "shift"), _e = w === "none" ? null : bl({
		...le,
		padding: {
			top: ae.top + 1 + oe,
			right: ae.right + 1 + ce,
			bottom: ae.bottom + 1 + se,
			left: ae.left + 1 + R
		},
		mainAxis: !D && w === "flip",
		crossAxis: T === "flip" && "alignment",
		fallbackAxisSideDirection: E
	}), ve = he ? null : vl({
		...le,
		rootBoundary: O,
		mainAxis: T !== "none",
		crossAxis: ge,
		limiter: u || D ? void 0 : yl((e) => {
			if (!ue.current) return {};
			let { width: t, height: n } = ue.current.getBoundingClientRect(), r = Ta(xa(e.placement)), i = r === "y" ? t : n, a = r === "y" ? ae.left + ae.right : ae.top + ae.bottom;
			return { offset: i / 2 + a / 2 };
		})
	}, [
		le,
		u,
		D,
		O,
		ae,
		T
	]);
	w === "shift" || T === "shift" || L === "center" ? me.push(ve, _e) : me.push(_e, ve), me.push(xl({
		...le,
		apply({ elements: { floating: e }, availableWidth: t, availableHeight: n, rects: r }) {
			if (!N.current) return;
			let i = e.style;
			i.setProperty(tu, `${t}px`), i.setProperty(nu, `${n}px`);
			let a = mt(e).devicePixelRatio || 1, { x: o, y: s, width: c, height: l } = r.reference, u = (Math.round((o + c) * a) - Math.round(o * a)) / a, d = (Math.round((s + l) * a) - Math.round(s * a)) / a;
			i.setProperty(Ql, `${u}px`), i.setProperty($l, `${d}px`);
		}
	}), ql((e) => ({
		element: ue.current || ln(e.elements.floating).createElement("div"),
		padding: ue.current ? d : 0
	}), [d]), {
		name: "transformOrigin",
		fn(e) {
			let { elements: { floating: t }, middlewareData: n, placement: r, platform: o, rects: s, y: c } = e, l = xa(r), u = Sa(r), d = Ta(l) === "y", f = ue.current, p = typeof a == "function" ? a(iu(e, i, P)) : a, m;
			m = !f && u && Math.abs(d ? n.shift?.x || 0 : n.shift?.y || 0) <= 1 ? u === "start" === (d && o.isRTL?.(t) === !0) ? "100%" : "0%" : `${(d ? n.arrow?.x || 0 : n.arrow?.y || 0) + (d ? f?.clientWidth || 0 : f?.clientHeight || 0) / 2}px`;
			let h = l === "top" || l === "left" ? `calc(100% + ${p}px)` : `${-p}px`;
			return ge && d && Math.abs(n.shift?.y || 0) > p && (h = `${s.reference.y + s.reference.height / 2 - c}px`), t.style.setProperty(eu, d ? `${m} ${h}` : `${h} ${m}`), {};
		}
	}, Jl, x), G(() => {
		!g && h && h.update({
			referenceElement: null,
			floatingElement: null,
			domReferenceElement: null,
			positionReference: null
		});
	}, [g, h]);
	let ye = _.useMemo(() => ({
		ancestorScroll: !f,
		elementResize: !f && typeof ResizeObserver < "u",
		layoutShift: !f && typeof IntersectionObserver < "u"
	}), [f]), { refs: be, elements: xe, x: Se, y: Ce, middlewareData: B, update: we, placement: V, context: Te, isPositioned: Ee, floatingStyles: De } = t({
		rootContext: h,
		open: m ? g : void 0,
		placement: ie,
		middleware: me,
		strategy: r,
		whileElementsMounted: m ? void 0 : (...e) => il(...e, ye),
		nodeId: b,
		externalTree: C
	}), { sideX: Oe, sideY: ke } = B.adaptiveOrigin || Yl, Ae = Ee ? r : "fixed", je = _.useMemo(() => {
		let e;
		return e = Ee ? x ? {
			position: Ae,
			[Oe]: Se,
			[ke]: Ce
		} : {
			...De,
			position: Ae
		} : {
			position: Ae,
			top: 0,
			left: 0
		}, e[tu] = "100vw", e[nu] = "100vh", Ee || (e.opacity = 0), e;
	}, [
		x,
		Ae,
		Oe,
		Se,
		ke,
		Ce,
		De,
		Ee
	]), Me = _.useRef(null);
	G(() => {
		if (!g) return;
		let e = M.current, t = typeof e == "function" ? e() : e, n = (su(t) ? t.current : t) || null;
		n !== Me.current && (be.setPositionReference(n), Me.current = n);
	}, [
		g,
		be,
		j,
		M
	]), _.useEffect(() => {
		if (!g) return;
		let e = M.current;
		typeof e != "function" && su(e) && e.current !== Me.current && (be.setPositionReference(e.current), Me.current = e.current);
	}, [
		g,
		be,
		j,
		M
	]), _.useEffect(() => {
		if (m && g && xe.reference && xe.floating) return il(xe.reference, xe.floating, we, ye);
	}, [
		m,
		g,
		xe,
		we,
		ye
	]);
	let Ne = xa(V), Pe = ru(i, Ne, P), Fe = Sa(V) || "center", Ie = !!B.hide?.referenceHidden;
	G(() => {
		S && g && Ee && (Ne !== re || te && Fe !== L) && ee(V);
	}, [
		S,
		te,
		g,
		Ee,
		V,
		Ne,
		Fe,
		re,
		L
	]);
	let Le = _.useMemo(() => ({
		position: "absolute",
		top: B.arrow?.y,
		left: B.arrow?.x
	}), [B.arrow]), Re = B.arrow?.centerOffset !== 0;
	return _.useMemo(() => ({
		positionerStyles: je,
		arrowStyles: Le,
		arrowRef: ue,
		arrowUncentered: Re,
		side: Pe,
		align: Fe,
		physicalSide: Ne,
		anchorHidden: Ie,
		refs: be,
		context: Te,
		isPositioned: Ee,
		update: we
	}), [
		je,
		Le,
		ue,
		Re,
		Pe,
		Fe,
		Ne,
		Ie,
		be,
		Te,
		Ee,
		we
	]);
}
function su(e) {
	return e != null && "current" in e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/InternalBackdrop.mjs
var cu = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { cutout: n, ...r } = e, i;
	if (n) {
		let e = n.getBoundingClientRect();
		i = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${e.left}px ${e.top}px,${e.left}px ${e.bottom}px,${e.right}px ${e.bottom}px,${e.right}px ${e.top}px,${e.left}px ${e.top}px)`;
	}
	return /*#__PURE__*/ (0, X.jsx)("div", {
		ref: t,
		role: "presentation",
		"data-base-ui-inert": "",
		...r,
		style: {
			position: "fixed",
			inset: 0,
			userSelect: "none",
			WebkitUserSelect: "none",
			clipPath: i
		}
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/useTriggerSwitchTransition.mjs
function lu(e) {
	let { store: t, domReference: n, positionerElement: r, open: i } = e, a = _.useRef(null), o = _.useRef(null), s = _s(r);
	G(() => {
		i || (o.current?.abort(), o.current = null, t.state.instantType === "trigger-change" && t.set("instantType", void 0));
	}, [i, t]), G(() => {
		let e = n, r = a.current;
		if (e && (a.current = e), !r || !e || e === r || !t.select("open")) return;
		t.set("instantType", void 0);
		let i = new AbortController();
		return o.current = i, s(() => {
			t.select("open") && t.set("instantType", "trigger-change");
		}, i.signal), () => {
			i.abort();
		};
	}, [
		n,
		s,
		t
	]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/getDisabledMountTransitionStyles.mjs
function uu(e) {
	return e === "starting" ? No : Cn;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/usePositioner.mjs
function du(e, t, { styles: n, transitionStatus: r, props: i, refs: a, hidden: o, inert: s = !1 }) {
	let c = { ...n };
	return s && (c.pointerEvents = "none"), Dn("div", e, {
		state: t,
		ref: a,
		props: [
			{
				role: "presentation",
				hidden: o,
				style: c
			},
			uu(r),
			i
		],
		stateAttributesMapping: Ni
	});
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useScrollLock.mjs
var fu = {}, pu = {}, mu = "";
function hu(e, t) {
	return bt(e) ? e : t;
}
function gu(e, t, n) {
	return /hidden|clip/.test(e.getComputedStyle(hu(t, n)).overflowY);
}
function _u(e) {
	if (typeof document > "u") return !1;
	let t = ln(e);
	return mt(t).innerWidth - t.documentElement.clientWidth > 0;
}
function vu(e) {
	if (!(typeof CSS < "u" && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) || typeof document > "u") return !1;
	let t = ln(e), n = t.documentElement, r = t.body, i = hu(n, r), a = i.style.overflowY, o = n.style.scrollbarGutter;
	n.style.scrollbarGutter = "stable", i.style.overflowY = "scroll";
	let s = i.offsetWidth;
	i.style.overflowY = "hidden";
	let c = i.offsetWidth;
	return i.style.overflowY = a, n.style.scrollbarGutter = o, s === c;
}
function yu(e) {
	let t = ln(e), n = t.documentElement, r = t.body, i = hu(n, r), a = {
		overflowY: i.style.overflowY,
		overflowX: i.style.overflowX
	};
	return Object.assign(i.style, {
		overflowY: "hidden",
		overflowX: "hidden"
	}), () => {
		Object.assign(i.style, a);
	};
}
function bu(e) {
	let t = ln(e), n = t.documentElement, r = t.body, i = mt(n), a = 0, o = 0, s = !1, c = ca.create();
	if (ni && (i.visualViewport?.scale ?? 1) !== 1) return () => {};
	function l() {
		let t = i.getComputedStyle(n), c = i.getComputedStyle(r), l = (t.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
		a = n.scrollTop, o = n.scrollLeft, fu = {
			scrollbarGutter: n.style.scrollbarGutter,
			overflowY: n.style.overflowY,
			overflowX: n.style.overflowX
		}, mu = n.style.scrollBehavior, pu = {
			position: r.style.position,
			height: r.style.height,
			width: r.style.width,
			boxSizing: r.style.boxSizing,
			overflowY: r.style.overflowY,
			overflowX: r.style.overflowX,
			scrollBehavior: r.style.scrollBehavior
		};
		let u = n.scrollHeight > n.clientHeight, d = n.scrollWidth > n.clientWidth, f = t.overflowY === "scroll" || c.overflowY === "scroll", p = t.overflowX === "scroll" || c.overflowX === "scroll", m = Math.max(0, i.innerWidth - r.clientWidth), h = Math.max(0, i.innerHeight - r.clientHeight), g = parseFloat(c.marginTop) + parseFloat(c.marginBottom), _ = parseFloat(c.marginLeft) + parseFloat(c.marginRight), v = hu(n, r);
		s = vu(e), s ? (n.style.scrollbarGutter = l, v.style.overflowY = "hidden", v.style.overflowX = "hidden") : (Object.assign(n.style, {
			scrollbarGutter: l,
			overflowY: "hidden",
			overflowX: "hidden"
		}), (u || f) && (n.style.overflowY = "scroll"), (d || p) && (n.style.overflowX = "scroll"), Object.assign(r.style, {
			position: "relative",
			height: g || h ? `calc(100dvh - ${g + h}px)` : "100dvh",
			width: _ || m ? `calc(100vw - ${_ + m}px)` : "100vw",
			boxSizing: "border-box",
			overflowY: "hidden",
			overflowX: "hidden",
			scrollBehavior: "unset"
		}), r.scrollTop = a, r.scrollLeft = o, n.setAttribute("data-base-ui-scroll-locked", ""), n.style.scrollBehavior = "unset");
	}
	function u() {
		Object.assign(n.style, fu), Object.assign(r.style, pu), s || (n.scrollTop = a, n.scrollLeft = o, n.removeAttribute("data-base-ui-scroll-locked"), n.style.scrollBehavior = mu);
	}
	function d() {
		u(), c.request(l);
	}
	l();
	let f = na(i, "resize", d);
	return () => {
		c.cancel(), u(), typeof i.removeEventListener == "function" && f();
	};
}
var xu = new class {
	lockCount = 0;
	restore = null;
	timeoutLock = Z.create();
	timeoutUnlock = Z.create();
	acquire(e) {
		return this.lockCount += 1, this.lockCount === 1 && this.restore === null && this.timeoutLock.start(0, () => this.lock(e)), this.release;
	}
	release = () => {
		--this.lockCount, this.lockCount === 0 && this.restore && this.timeoutUnlock.start(0, this.unlock);
	};
	unlock = () => {
		this.lockCount === 0 && this.restore && (this.restore?.(), this.restore = null);
	};
	lock(e) {
		if (this.lockCount === 0 || this.restore !== null) return;
		let t = ln(e), n = t.documentElement, r = t.body, i = mt(n);
		if (gu(i, n, r)) {
			let t = new i.MutationObserver(() => {
				gu(i, n, r) || (t.disconnect(), this.restore = null, this.lock(e));
			}), a = { attributes: !0 };
			t.observe(n, a), t.observe(r, a), this.restore = () => t.disconnect();
			return;
		}
		let a = Zr || !_u(e);
		this.restore = a ? yu(e) : bu(e);
	}
}();
function Su(e = !0, t = null) {
	G(() => {
		if (e) return xu.acquire(t);
	}, [e, t]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/useAnchoredPopupScrollLock.mjs
var Cu = 20;
function wu(e, t, n, r) {
	let [i, a] = _.useState(!1);
	G(() => {
		if (!e || !t || n == null) {
			a(!1);
			return;
		}
		let r = ln(n).documentElement.clientWidth, i = n.offsetWidth;
		a(r > 0 && i > 0 && i >= r - Cu);
	}, [
		e,
		t,
		n
	]), Su(e && (!t || i), r);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/positioner/PopoverPositioner.mjs
var Tu = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, anchor: a, positionMethod: o, side: s, align: c, sideOffset: l, alignOffset: u, collisionBoundary: d = "clipping-ancestors", collisionPadding: f, arrowPadding: p, sticky: m, disableAnchorTracking: h = !1, collisionAvoidance: g = Fo, ..._ } = e, v = Cl(), y = Rl(), b = Yo(), x = v.useState("floatingRootContext"), S = v.useState("mounted"), C = v.useState("open"), w = v.useState("openChangeReason"), T = v.useState("activeTriggerElement"), E = v.useState("modal"), D = v.useState("openMethod"), O = v.useState("positionerElement"), k = v.useState("instantType"), A = v.useState("transitionStatus"), j = au({
		anchor: a,
		floatingRootContext: x,
		positionMethod: o,
		mounted: S,
		side: s,
		sideOffset: l,
		align: c,
		alignOffset: u,
		arrowPadding: p,
		collisionBoundary: d,
		collisionPadding: f,
		sticky: m,
		disableAnchorTracking: h,
		keepMounted: y,
		nodeId: b,
		collisionAvoidance: g,
		adaptiveOrigin: v.useState("adaptiveOrigin")
	});
	lu({
		store: v,
		domReference: x.useState("domReferenceElement"),
		positionerElement: O,
		open: C
	});
	let M = E === !0 && w !== "trigger-hover";
	wu(C && M, D === "touch", O, T);
	let N = v.useStateSetter("positionerElement"), P = du(e, {
		open: C,
		side: j.side,
		align: j.align,
		anchorHidden: j.anchorHidden,
		instant: k
	}, {
		styles: j.positionerStyles,
		transitionStatus: A,
		props: _,
		refs: [t, N],
		hidden: !S,
		inert: !C
	});
	return /*#__PURE__*/ (0, X.jsxs)(Vl.Provider, {
		value: j,
		children: [S && M && /*#__PURE__*/ (0, X.jsx)(cu, {
			inert: Bl(!C),
			cutout: T
		}), /*#__PURE__*/ (0, X.jsx)(Xo, {
			id: b,
			children: P
		})]
	});
}), Eu = /* @__PURE__ */ new Set([
	"ArrowUp",
	"ArrowDown",
	"ArrowLeft",
	"ArrowRight",
	"Home",
	"End"
]), Du = /*#__PURE__*/ _.createContext(void 0);
function Ou(e) {
	let t = _.useContext(Du);
	if (t === void 0 && !e) throw Error(an(69));
	return t;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/closePart.mjs
var ku = /*#__PURE__*/ _.createContext(void 0);
function Au() {
	let [e, t] = _.useState(0), n = W(() => (t((e) => e + 1), () => {
		t((e) => Math.max(0, e - 1));
	}));
	return {
		context: _.useMemo(() => ({ register: n }), [n]),
		hasClosePart: e > 0
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/popup/PopoverPopup.mjs
var ju = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, initialFocus: a, finalFocus: o, ...s } = e, c = Cl(), l = Hl(), u = Ou(!0) != null, { context: d, hasClosePart: f } = Au(), p = c.useState("open"), m = c.useState("openMethod"), h = c.useState("instantType"), g = c.useState("transitionStatus"), _ = c.useState("popupProps"), v = c.useState("titleElementId"), y = c.useState("descriptionElementId"), b = c.useState("modal"), x = c.useState("mounted"), S = c.useState("openChangeReason"), C = c.useState("activeTriggerElement"), w = c.useState("floatingRootContext"), T = w.useState("floatingId"), E = c.useState("disabled"), D = c.useState("openOnHover"), O = c.useState("closeDelay");
	vs({
		open: p,
		ref: c.context.popupRef,
		onComplete() {
			p && c.context.onOpenChangeComplete?.(!0);
		}
	}), cc(w, {
		enabled: D && !E,
		closeDelay: O
	});
	let k = a === void 0 ? xs(c.context.popupRef) : a, A = b !== !1 && f;
	c.useSyncedValue("focusManagerModal", A);
	let j = c.useStateSetter("popupElement"), M = Dn("div", e, {
		state: {
			open: p,
			side: l.side,
			align: l.align,
			instant: h,
			transitionStatus: g
		},
		ref: [
			t,
			c.context.popupRef,
			j
		],
		props: [
			_,
			{
				id: T,
				role: "dialog",
				...bs,
				"aria-labelledby": v,
				"aria-describedby": y,
				onKeyDown(e) {
					u && Eu.has(e.key) && e.stopPropagation();
				}
			},
			uu(g),
			s
		],
		stateAttributesMapping: Pi
	});
	return /*#__PURE__*/ (0, X.jsx)(ss, {
		context: w,
		openInteractionType: m,
		modal: A,
		disabled: !x || S === "trigger-hover",
		initialFocus: k,
		returnFocus: o,
		restoreFocus: "popup",
		getInsideElements: () => [c.context.beforeTriggerFocusGuardRef.current],
		previousFocusableElement: vt(C) ? C : void 0,
		nextFocusableElement: c.context.triggerFocusTargetRef,
		beforeContentFocusGuardRef: c.context.beforeContentFocusGuardRef,
		children: /*#__PURE__*/ (0, X.jsx)(ku.Provider, {
			value: d,
			children: M
		})
	});
}), Mu = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = Cl(), s = Ml(a.id);
	return o.useSyncedValueWithCleanup("titleElementId", s), Dn("h2", e, {
		ref: t,
		props: [{ id: s }, a]
	});
}), Nu = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = Cl(), s = Ml(a.id);
	return o.useSyncedValueWithCleanup("descriptionElementId", s), Dn("p", e, {
		ref: t,
		props: [{ id: s }, a]
	});
}), Pu = _.createContext({
	container: null,
	boundary: null,
	registerTrigger: () => {}
});
function Fu({ ...e }) {
	let [t, n] = _.useState(null), [r, i] = _.useState(null), a = _.useCallback((e) => {
		let t = e?.closest(".cashier-ds, .cashier-paper, .dark") ?? null, r = e?.closest("[role=\"dialog\"], [data-cashier-surface]") ?? t;
		n((e) => e === t ? e : t), i((e) => e === r ? e : r);
	}, []), o = _.useMemo(() => ({
		container: t,
		boundary: r,
		registerTrigger: a
	}), [
		t,
		r,
		a
	]);
	return /* @__PURE__ */ (0, X.jsx)(Pu.Provider, {
		value: o,
		children: /* @__PURE__ */ (0, X.jsx)(kl, {
			"data-slot": "popover",
			...e
		})
	});
}
function Iu({ ref: e, ...t }) {
	let { registerTrigger: n } = _.useContext(Pu), r = _.useCallback((t) => {
		n(t), typeof e == "function" ? e(t) : e && "current" in e && (e.current = t);
	}, [e, n]);
	return /* @__PURE__ */ (0, X.jsx)(Il, {
		ref: r,
		"data-slot": "popover-trigger",
		...t
	});
}
function Lu({ className: e, align: t = "center", alignOffset: n = 0, side: r = "bottom", sideOffset: i = 4, ...a }) {
	let { container: o, boundary: s } = _.useContext(Pu);
	return /* @__PURE__ */ (0, X.jsx)(zl, {
		container: o,
		children: /* @__PURE__ */ (0, X.jsx)(Tu, {
			align: t,
			alignOffset: n,
			side: r,
			sideOffset: i,
			collisionBoundary: s ?? void 0,
			collisionPadding: 16,
			className: "isolate z-50",
			children: /* @__PURE__ */ (0, X.jsx)(ju, {
				"data-slot": "popover-content",
				className: Y("z-50 flex w-72 origin-(--transform-origin) flex-col gap-0.5 rounded-card bg-popover p-4 text-popover-foreground shadow-[var(--shadow-popover,0_10px_28px_rgba(15,23,42,0.12))] outline-hidden duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", e),
				...a
			})
		})
	});
}
function Ru({ className: e, ...t }) {
	return /* @__PURE__ */ (0, X.jsx)(Mu, {
		"data-slot": "popover-title",
		className: Y("type-callout text-foreground font-medium", e),
		...t
	});
}
function zu({ className: e, ...t }) {
	return /* @__PURE__ */ (0, X.jsx)(Nu, {
		"data-slot": "popover-description",
		className: Y("type-footnote text-muted-foreground font-normal", e),
		...t
	});
}
// src/blik-copy.ts
var Bu = { "en-GB": {
	pendingTitle: "Waiting for approval",
	successTitle: "Deposit complete",
	failedTitle: "Deposit unsuccessful",
	delayedTitle: "Taking longer than usual",
	delayedBody: "We're still waiting on your bank. Please don't try again yet.",
	expiredTitle: "BLIK code expired",
	expiredBody: "The 2-minute approval window ended.",
	checkingTitle: "Checking deposit status",
	checkingBody: "Confirming with your bank. Please don't pay again yet.",
	pendingStep: "Awaiting bank approval",
	startedStep: "Deposit started",
	startedDetail: "BLIK request sent to your bank.",
	pendingDetail: "Open your bank app to approve.",
	notChargedDetail: "Open your bank app to approve.",
	checkingStep: "Confirming with your bank",
	checkingDetail: "Waiting for a final update from your bank.",
	expiredStep: "Code expired",
	expiredDetail: "No approval received within 2 minutes.",
	confirmedStep: "Payment approved",
	confirmedDetail: "Approved in your banking app.",
	balanceStep: "Added to your balance",
	balanceNotAdded: "Not added to balance",
	balanceWillAdd: "Added to your balance",
	balanceFuture: "Instant once approved.",
	balanceDone: "Ready to play.",
	failedStep: "Payment not completed",
	failedDetail: "The payment couldn't be completed.",
	failedBody: "This payment couldn't be completed.",
	canceledStep: "Deposit canceled",
	canceledDetail: "Stopped before confirmation.",
	canceledBody: "You weren't charged.",
	canceledTitle: "Deposit canceled",
	notReached: "Not added.",
	declinedBankTitle: "Declined by your bank",
	declinedBankBody: "Check your bank limits or try another method.",
	declinedFundsTitle: "Insufficient funds",
	declinedFundsBody: "Check your balance or try a smaller amount.",
	declinedCardTitle: "Card declined",
	declinedCardBody: "Check your card details or try another method.",
	declinedProviderTitle: "Payment service unavailable",
	declinedProviderBody: "Please try again shortly or use another method.",
	declinedTechnicalTitle: "Connection interrupted",
	declinedTechnicalBody: "Please try again or choose another method.",
	failedGenericBody: "This payment couldn't be completed.",
	cancelOpen: "Cancel deposit",
	cancelChecking: "Checking deposit status",
	cancelCheckingBody: "Confirming whether this deposit can still be canceled.",
	cancelTitle: "Cancel this deposit?",
	cancelBody: "Your bank hasn't confirmed this payment yet, so you haven't been charged.",
	cancelBlocked: "Deposit can't be canceled",
	cancelBlockedBody: "This payment is already being processed. Once confirmed, it will be added to your balance automatically.",
	cancelKeep: "Keep waiting",
	cancelGotIt: "Got it",
	cancelProgress: "Canceling…",
	cancelErrorTitle: "Couldn't cancel this deposit",
	cancelError: "Something went wrong on our side. Your deposit is still active, and we'll keep checking its status automatically.",
	amount: "Deposit amount",
	requestedAmount: "Requested amount",
	chargedAmount: "Amount charged",
	creditedAmount: "Amount added",
	method: "Payment method",
	fee: "Estimated fee",
	chargedWarningTitle: "Your account may have been charged",
	chargedWarningBody: "Check your banking app before trying again. If funds left your account, contact support with your transaction ID.",
	feePaid: "Fee paid",
	requestedTotal: "Requested total",
	totalPaid: "Total paid",
	reference: "Transaction ID",
	copyReference: "Copy transaction ID",
	copiedReference: "Transaction ID copied",
	copyFailed: "Could not copy. Select the transaction ID to copy it.",
	viewTransaction: "View transaction",
	backToGame: "Back to game",
	anotherDeposit: "Make another deposit",
	chooseMethod: "Choose another method",
	contactSupport: "Contact support",
	date: "Started",
	close: "Close",
	retry: "Try BLIK again"
} };
// src/components/deposit-timeline.tsx
function Vu({ title: e, detail: t, state: n, connector: r = !1, current: i = !1 }) {
	return /* @__PURE__ */ (0, X.jsxs)("li", {
		"aria-current": i ? "step" : void 0,
		className: "relative flex gap-3 pb-3 last:pb-0",
		children: [
			r && /* @__PURE__ */ (0, X.jsx)("span", {
				className: "absolute bottom-[2px] left-[12px] top-[24px] w-[1.5px] -translate-x-1/2 rounded-full bg-hairline-strong",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, X.jsx)("span", {
				className: "relative z-10 flex h-[22px] w-6 shrink-0 items-center justify-center",
				"aria-hidden": "true",
				children: n === "complete" ? /* @__PURE__ */ (0, X.jsx)("span", {
					className: "flex size-[22px] items-center justify-center rounded-full bg-success-solid text-white",
					children: /* @__PURE__ */ (0, X.jsx)(ue, { className: "size-3.5 stroke-[2.5]" })
				}) : n === "failed" ? /* @__PURE__ */ (0, X.jsx)("span", {
					className: "flex size-[22px] items-center justify-center rounded-full bg-danger-solid text-white",
					children: /* @__PURE__ */ (0, X.jsx)(lt, { className: "size-3.5 stroke-[2.5]" })
				}) : n === "canceled" ? /* @__PURE__ */ (0, X.jsx)("span", {
					className: "flex size-[22px] items-center justify-center rounded-full bg-neutral-solid text-white",
					children: /* @__PURE__ */ (0, X.jsx)(lt, { className: "size-3.5 stroke-[2.5]" })
				}) : n === "current" ? /* @__PURE__ */ (0, X.jsx)("span", {
					className: "flex size-[22px] items-center justify-center rounded-full bg-warning-solid text-white",
					children: /* @__PURE__ */ (0, X.jsx)(ye, { className: "size-3.5 stroke-[2.25]" })
				}) : n === "expired" ? /* @__PURE__ */ (0, X.jsx)("span", {
					className: "flex size-[22px] items-center justify-center rounded-full bg-neutral-solid text-white",
					children: /* @__PURE__ */ (0, X.jsx)(ye, { className: "size-3.5 stroke-[2.25]" })
				}) : /* @__PURE__ */ (0, X.jsx)("span", { className: "size-5 rounded-full border-[1.5px] border-hairline-strong bg-surface-1 dark:bg-surface-2" })
			}),
			/* @__PURE__ */ (0, X.jsxs)("span", {
				className: "grid min-w-0 pt-0.5",
				children: [/* @__PURE__ */ (0, X.jsx)("span", {
					className: `type-footnote font-medium ${n === "upcoming" || n === "unreached" ? "text-muted-foreground" : "text-foreground"}`,
					children: e
				}), t ? /* @__PURE__ */ (0, X.jsx)("span", {
					className: "type-caption-1 mt-0.5 text-muted-foreground font-normal",
					children: t
				}) : null]
			})
		]
	});
}
function Hu(e) {
	let t = Bu[e.locale ?? "en-GB"], n = e.status === "success", r = e.status === "failed", i = e.status === "canceled", a = e.status === "expired", o = e.status === "unknown", s = !!(r || i || a), c = e.status === "success" ? 2 : 1, l = e.method || "your provider", u = e.flow === "blik" || !e.flow && e.method === "BLIK", z3 = !!e.card3ds, d = z3 ? "Security check sent to your bank." : e.flow === "card" ? "Sent to your bank for approval." : e.flow === "bank" ? "Transfer request sent to your bank." : e.flow === "wallet" ? `Sent to ${l} for confirmation.` : t.startedDetail, f = z3 ? "Confirmed by your card issuer." : e.flow === "card" ? "Approved by your bank." : e.flow === "bank" ? "Transfer confirmed by your bank." : e.flow === "wallet" ? `Approved by ${l}.` : t.confirmedDetail, p = z3 ? "Awaiting bank approval" : e.flow === "card" ? "Awaiting 3D Secure" : e.flow === "bank" ? "Awaiting bank confirmation" : e.flow === "wallet" ? "Awaiting confirmation" : t.pendingStep, m = z3 ? "Confirm the Visa 4242 payment in your bank app." : e.flow === "card" ? "Approve the security check if your bank prompts you." : e.flow === "bank" ? "Waiting for your bank to confirm the transfer." : e.flow === "wallet" ? `Waiting for ${l} to confirm.` : t.pendingDetail, h = e.flow === "card" ? "Confirming with your bank" : e.flow === "wallet" ? `Confirming with ${l}` : t.checkingStep, g = z3 ? "Waiting for a final update from your card issuer." : e.flow === "card" ? "Waiting for a final update from your bank." : e.flow === "wallet" ? `Waiting for a final update from ${l}.` : t.checkingDetail, _ = e.declineReason === "bank" || e.declineReason === "funds" || e.declineReason === "card" ? "Payment declined" : t.failedStep, v = z3 ? "Declined by your card issuer." : e.declineReason === "bank" ? "Declined by your bank." : e.declineReason === "funds" ? "Not enough funds in your account." : e.declineReason === "card" ? "Declined by your bank." : e.declineReason === "provider" ? "We couldn't process this payment." : e.declineReason === "technical" ? "Lost connection before confirmation." : t.failedDetail, y = u ? t.expiredStep : "Request expired", b = u ? t.expiredDetail : "No confirmation received before timeout.", x = z3 ? "Instant once approved." : e.flow === "bank" ? "Credited as soon as the transfer arrives." : t.balanceFuture, S = [
		{
			title: z3 ? "Card payment started" : t.startedStep,
			detail: d
		},
		{
			title: n ? z3 ? "Payment verified" : t.confirmedStep : i ? t.canceledStep : r ? _ : a ? y : o || e.delayed ? h : p,
			detail: n ? f : i ? t.canceledDetail : r ? v : a ? b : o || e.delayed ? g : m
		},
		{
			title: t.balanceStep,
			detail: n ? t.balanceDone : s ? z3 ? "Your card wasn't charged." : void 0 : x
		}
	];
	return /* @__PURE__ */ (0, X.jsx)("ol", {
		className: "grid",
		"aria-label": "Deposit status",
		children: S.map((e, o) => {
			let l = n || o < c ? "complete" : o === c ? r ? "failed" : i ? "canceled" : a ? "expired" : "current" : s ? "unreached" : "upcoming", u = o === S.length - 1, d = u ? n ? t.balanceStep : s ? t.balanceNotAdded : t.balanceWillAdd : e.title, f = u && !n && !s ? x : e.detail;
			return /* @__PURE__ */ (0, X.jsx)(Vu, {
				title: d,
				detail: f,
				state: l,
				current: l === "current",
				connector: o < S.length - 1
			}, `${o}-${d}`);
		})
	});
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useControlled.mjs
function Uu({ controlled: e, default: t, name: n, state: r = "value" }) {
	let { current: i } = _.useRef(e !== void 0), [a, o] = _.useState(() => t);
	return [i && e !== void 0 ? e : a, _.useCallback((e) => {
		i || o(e);
	}, [])];
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/collapsible/root/useCollapsibleRoot.mjs
function Wu(e) {
	let { open: t, defaultOpen: n = !1, onOpenChange: r, disabled: i } = e, [a, o] = Uu({
		controlled: t,
		default: n,
		name: "Collapsible",
		state: "open"
	}), { mounted: s, setMounted: c, transitionStatus: l } = ps(a, !0, !0), u = Ml(), [d, f] = _.useState(), p = d === null ? void 0 : d ?? u, m = W((e) => {
		let t = !a, n = Ji(Xi, e.nativeEvent);
		r(t, n), n.isCanceled || o(t);
	});
	return _.useMemo(() => ({
		defaultPanelId: u,
		disabled: i,
		handleTrigger: m,
		mounted: s,
		open: a,
		panelId: p,
		setMounted: c,
		setOpen: o,
		setPanelIdState: f,
		transitionStatus: l
	}), [
		u,
		i,
		m,
		s,
		a,
		p,
		c,
		o,
		f,
		l
	]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/collapsible/root/CollapsibleRootContext.mjs
var Gu = /*#__PURE__*/ _.createContext(void 0);
function Ku() {
	let e = _.useContext(Gu);
	if (e === void 0) throw Error(an(15));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/collapsible/panel/CollapsiblePanelDataAttributes.mjs
var qu = "data-open", Ju = "data-closed", Yu = gi, Xu = "data-panel-open", Zu = { [qu]: "" }, Qu = { [Ju]: "" }, $u = { open(e) {
	return e ? { [Xu]: "" } : null;
} }, ed = {
	open(e) {
		return e ? Zu : Qu;
	},
	...bi
}, td = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { render: n, className: r, defaultOpen: i = !1, disabled: a = !1, onOpenChange: o, open: s, style: c, ...l } = e, u = W(o), d = Wu({
		open: s,
		defaultOpen: i,
		onOpenChange: u,
		disabled: a
	}), f = _.useMemo(() => ({
		open: d.open,
		disabled: d.disabled,
		transitionStatus: d.transitionStatus
	}), [
		d.open,
		d.disabled,
		d.transitionStatus
	]), p = _.useMemo(() => ({
		...d,
		onOpenChange: u,
		state: f
	}), [
		d,
		u,
		f
	]), m = Dn("div", e, {
		state: f,
		ref: t,
		props: l,
		stateAttributesMapping: ed
	});
	return /*#__PURE__*/ (0, X.jsx)(Gu.Provider, {
		value: p,
		children: m
	});
}), nd = {
	...$u,
	...bi
}, rd = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { panelId: n, open: r, handleTrigger: i, state: a, disabled: o } = Ku(), { className: s, disabled: c = o, render: l, nativeButton: u = !0, style: d, ...f } = e, { getButtonProps: p, buttonRef: m } = dn({
		disabled: c,
		native: u
	});
	return Dn("button", e, {
		state: a,
		ref: [t, m],
		props: [
			{
				"aria-controls": r ? n : void 0,
				"aria-expanded": r,
				onClick: i
			},
			f,
			p
		],
		stateAttributesMapping: nd
	});
}), id = {
	height: void 0,
	width: void 0
};
function ad(e) {
	let { externalRef: t, hiddenUntilFound: n, id: r, keepMounted: i, mounted: a, onOpenChange: o, open: s, setMounted: c, setOpen: l, transitionStatus: u } = e, d = _.useRef(null), f = _.useRef(null), [p, m] = _.useState(id), h = _.useRef(id), g = _.useRef(!1), v = _.useRef(s), y = _.useRef(!1), [b, x] = _.useState(!1), S = _.useRef(null), C = pn(t, d), w = ia(s), T = _s(d), E = !s && !a, D = b ? "idle" : u, O = s && (v.current || y.current), k = !s && a && f.current === "css-animation" && p.height === void 0 && p.width === void 0 ? h.current : p, A = n && E && f.current !== "css-animation", j = W((e, t = !0) => {
		t && (h.current = e), m(e);
	}), M = W(() => {
		S.current?.(), S.current = null;
	}), N = W((e) => {
		M(), S.current = () => {
			S.current = null, e();
		};
	}), P = W(() => {
		s && a && f.current === "css-animation" && (y.current = !0);
	});
	G(() => {
		b && u !== "starting" && x(!1);
	}, [b, u]), _.useEffect(() => () => {
		P(), M();
	}, [P, M]), G(() => {
		s || (v.current = !1, y.current = !1);
		let e = d.current;
		if (!e) return;
		!s && S.current && M();
		let t = sd(e, O);
		if (f.current = t, s && u === "idle" && v.current && t === "css-animation") {
			h.current = od(e);
			return;
		}
		if (s && u === "starting") {
			let n = g.current;
			if (g.current = !1, t === "none") {
				j(od(e)), x(!0);
				return;
			}
			if (t === "css-transition") {
				let t = ud(e);
				if (j(od(e)), !n) return t;
				let r = ld(e, "transition-duration", "0s");
				return N(r), x(!0), t;
			}
			j(od(e));
			let r = ld(e, "animation-name", "none");
			if (!n) {
				r();
				return;
			}
			let i = ld(e, "animation-duration", "0s");
			r(), N(i), x(!0);
			return;
		}
		if (!s && a && (u === "idle" || u === "starting")) {
			if (t === "none") {
				j(id, !1), c(!1);
				return;
			}
			j(od(e));
			return;
		}
		if (u !== "ending") return;
		if (t === "none") {
			c(!1);
			return;
		}
		let n = od(e);
		n.height > 0 || n.width > 0 ? (j(n), t === "css-animation" && ld(e, "animation-name", "none")()) : c(!1);
	}, [
		a,
		s,
		M,
		j,
		c,
		N,
		O,
		u
	]), vs({
		enabled: s && a && D === "idle",
		open: !0,
		ref: d,
		onComplete() {
			s && j(id, !1);
		}
	}), _.useEffect(() => {
		if (s || !a || D !== "ending") return;
		if (!d.current) {
			c(!1), j(id, !1);
			return;
		}
		let e = new AbortController(), t = -1;
		function n() {
			w.current || (c(!1), j(id, !1));
		}
		return t = ca.request(() => {
			T(n, e.signal);
		}), () => {
			ca.cancel(t), e.abort();
		};
	}, [
		w,
		a,
		s,
		D,
		T,
		j,
		c
	]), G(() => {
		let e = d.current;
		e && n && E && e.setAttribute("hidden", "until-found");
	}, [E, n]), _.useEffect(function() {
		let e = d.current;
		if (!e) return;
		let t = Z.create(), n = -1, r = (r, i) => {
			t.start(0, () => {
				w.current || (n = ca.request(() => {
					w.current || (r && (g.current = !1), i && e.setAttribute(Yu, ""), e.setAttribute("hidden", "until-found"));
				}));
			});
		}, i = na(e, "beforematch", (t) => {
			let n = Ji(Yi, t);
			if (o(!0, n), n.isCanceled) {
				r(!1, !1);
				return;
			}
			g.current = !0;
			let i = e.hasAttribute(Yu);
			e.removeAttribute(Yu), l(!0), r(!0, i);
		});
		return () => {
			t.clear(), ca.cancel(n), i();
		};
	}, [
		w,
		o,
		l
	]);
	let F = i || n || a || s;
	return {
		height: k.height,
		props: {
			...A ? { [Yu]: "" } : void 0,
			hidden: E,
			id: r
		},
		ref: C,
		shouldPreventOpenAnimation: O,
		shouldRender: F,
		transitionStatus: D,
		width: k.width
	};
}
function od(e) {
	return {
		height: e.scrollHeight,
		width: e.scrollWidth
	};
}
function sd(e, t) {
	let n = mt(e).getComputedStyle(e), r = (n.animationName.split(",").map((e) => e.trim()).some((e) => e !== "" && e !== "none") || t) && cd(n.animationDuration), i = cd(n.transitionDuration);
	return r && i || i ? "css-transition" : r ? "css-animation" : "none";
}
function cd(e) {
	return e.split(",").map((e) => e.trim()).some((e) => e !== "" && Number.parseFloat(e) > 0);
}
function ld(e, t, n) {
	let r = e.style.getPropertyValue(t), i = e.style.getPropertyPriority(t);
	return e.style.setProperty(t, n), () => {
		r === "" ? e.style.removeProperty(t) : e.style.setProperty(t, r, i);
	};
}
function ud(e) {
	let t = {
		"justify-content": e.style.justifyContent,
		"align-items": e.style.alignItems,
		"align-content": e.style.alignContent,
		"justify-items": e.style.justifyItems
	};
	Object.keys(t).forEach((t) => {
		e.style.setProperty(t, "initial", "important");
	});
	function n() {
		Object.entries(t).forEach(([t, n]) => {
			n === "" ? e.style.removeProperty(t) : e.style.setProperty(t, n);
		});
	}
	let r = ca.request(n);
	return () => {
		ca.cancel(r), n();
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/collapsible/panel/CollapsiblePanelCssVars.mjs
var dd = "--collapsible-panel-height", fd = "--collapsible-panel-width", pd = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { className: n, hiddenUntilFound: r, keepMounted: i, render: a, id: o, style: s, ...c } = e, { defaultPanelId: l, mounted: u, onOpenChange: d, open: f, setMounted: p, setPanelIdState: m, setOpen: h, state: g, transitionStatus: _ } = Ku(), v = r ?? !1, y = i ?? !1, b = o || void 0, x = b ?? l;
	G(() => (m((e) => b ?? (e === null ? void 0 : e)), () => {
		m((e) => e === b ? null : e);
	}), [b, m]);
	let { height: S, props: C, ref: w, shouldPreventOpenAnimation: T, shouldRender: E, transitionStatus: D, width: O } = ad({
		externalRef: t,
		hiddenUntilFound: v,
		id: x,
		keepMounted: y,
		mounted: u,
		onOpenChange: d,
		open: f,
		setMounted: p,
		setOpen: h,
		transitionStatus: _
	}), k = {
		...g,
		transitionStatus: D
	}, A = En(s, k), j = Dn("div", {
		...e,
		style: void 0
	}, {
		state: k,
		ref: w,
		props: [
			C,
			{ style: {
				[dd]: S === void 0 ? "auto" : `${S}px`,
				[fd]: O === void 0 ? "auto" : `${O}px`
			} },
			c,
			A ? { style: A } : void 0,
			T ? { style: { animationName: "none" } } : void 0
		],
		stateAttributesMapping: ed
	});
	return E ? j : null;
});
// src/components/ui/collapsible.tsx
function md({ ...e }) {
	return /* @__PURE__ */ (0, X.jsx)(td, {
		"data-slot": "collapsible",
		...e
	});
}
function hd({ ...e }) {
	return /* @__PURE__ */ (0, X.jsx)(rd, {
		"data-slot": "collapsible-trigger",
		...e
	});
}
function gd({ ...e }) {
	return /* @__PURE__ */ (0, X.jsx)(pd, {
		"data-slot": "collapsible-content",
		...e
	});
}
// src/components/cashier-ds/field-shell.tsx
var _d = {
	text: "h-14",
	grouped: "h-[54px]"
}, vd = {
	within: "focus-within:border-primary focus-within:ring-[3px] focus-within:ring-accent-ring",
	visible: "focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-accent-ring",
	focus: "focus:border-primary focus:ring-[3px] focus:ring-accent-ring"
}, yd = {
	within: "focus-within:ring-2 focus-within:ring-inset focus-within:ring-primary dark:focus-within:ring-primary",
	visible: "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary dark:focus-visible:ring-primary",
	focus: "focus:ring-2 focus:ring-inset focus:ring-primary dark:focus:ring-primary"
}, bd = {
	within: "focus-within:border-2 focus-within:border-primary focus-within:ring-[3px] focus-within:ring-accent-ring",
	visible: "focus-visible:border-2 focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-accent-ring",
	focus: "focus:border-2 focus:border-primary focus:ring-[3px] focus:ring-accent-ring"
}, xd = {
	within: "focus-within:border-danger focus-within:ring-danger/15 dark:focus-within:ring-danger/20",
	visible: "focus-visible:border-danger focus-visible:ring-danger/15 dark:focus-visible:ring-danger/20",
	focus: "focus:border-danger focus:ring-danger/15 dark:focus:ring-danger/20"
}, Sd = {
	within: "focus-within:ring-danger dark:focus-within:ring-danger",
	visible: "focus-visible:ring-danger dark:focus-visible:ring-danger",
	focus: "focus:ring-danger dark:focus:ring-danger"
};
function Cd({ tone: e = "surface", error: t = !1, disabled: n = !1, focusPseudo: r = "within" } = {}) {
	return Y(e === "flat" || e === "page" ? Y("rounded-control transition-[box-shadow,background-color] duration-150", e === "page" ? "bg-surface-2" : "bg-surface-1", bd[r]) : e === "grouped" ? Y("border-0 bg-transparent transition-[box-shadow,background-color] duration-150", yd[r]) : Y("rounded-control border border-hairline transition-[border-color,box-shadow,background-color] duration-150 dark:border-hairline-strong", e === "well" ? "bg-well dark:bg-well" : "bg-surface-1", vd[r]), t && (e === "grouped" || e === "flat" || e === "page" ? Y("ring-2 ring-inset ring-danger/70 dark:ring-danger/60", Sd[r]) : Y("border-danger/70 dark:border-danger/60", xd[r])), n && "pointer-events-none opacity-50");
}
function wd({ htmlFor: e, label: t, trailing: n, error: r = !1, className: i }) {
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		className: Y("flex items-baseline justify-between gap-3", i),
		children: [/* @__PURE__ */ (0, X.jsx)("label", {
			htmlFor: e,
			className: Y("type-footnote text-muted-foreground font-semibold", r && "text-danger"),
			children: t
		}), n ? /* @__PURE__ */ (0, X.jsx)("span", {
			className: "type-caption-1 min-w-0 shrink-0 text-right tabular-nums text-muted-foreground font-normal",
			children: n
		}) : null]
	});
}
function Td({ htmlFor: e, label: t, labelTrailing: n, error: r = !1, className: i, children: a }) {
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		className: Y("grid gap-2", i),
		children: [/* @__PURE__ */ (0, X.jsx)(wd, {
			htmlFor: e,
			label: t,
			trailing: n,
			error: r
		}), a]
	});
}
// src/components/ui/code-input.tsx
function Ed(e, t = 3) {
	let n = [];
	for (let r = 0; r < e.length; r += t) n.push(e.slice(r, r + t));
	return n.join(" ");
}
var Dd = (e) => e.replace(/\D/g, "");
function Od(e, t) {
	return e <= 0 || t <= 0 ? Math.max(0, e) : e + Math.floor((e - 1) / t);
}
function kd({ id: e, label: t, value: n, onChange: r, length: i = 6, groupSize: a = 3, autoFocus: o = !1, error: s = !1, disabled: c = !1, status: l, hint: u, variant: d = "default", surface: f = "default", "aria-describedby": p, className: m }) {
	let h = (0, _.useRef)(null), g = (0, _.useRef)(null), v = Dd(n).slice(0, i);
	(0, _.useEffect)(() => {
		let e = g.current;
		if (!e) return;
		g.current = null;
		let t = h.current;
		if (!t || document.activeElement !== t || Dd(t.value).slice(0, i) !== e.digits) return;
		let n = Math.min(Od(e.caretDigits, a), t.value.length);
		t.setSelectionRange(n, n);
	}, [
		n,
		a,
		i
	]);
	let y = t ?? `${i}-digit code`, b = v.length > 0, x = v.length === i, S = `${e}-status`, C = `${e}-hint`, w = u ? /* @__PURE__ */ (0, X.jsx)("p", {
		id: C,
		className: Y("type-caption-1 px-0.5 font-normal", s ? "text-danger" : "text-muted-foreground"),
		role: s ? "alert" : void 0,
		children: u
	}) : null, T = async () => {
		if (!c) try {
			if (!navigator.clipboard?.readText) {
				h.current?.focus();
				return;
			}
			let e = Dd(await navigator.clipboard.readText()).slice(0, i);
			if (!e) {
				h.current?.focus();
				return;
			}
			g.current = {
				digits: e,
				caretDigits: e.length
			}, r(e), h.current?.focus();
		} catch {
			h.current?.focus();
		}
	}, E = () => {
		c || (g.current = {
			digits: "",
			caretDigits: 0
		}, r(""), h.current?.focus());
	}, D = l ?? (x ? /* @__PURE__ */ (0, X.jsxs)("span", {
		className: "type-caption-1 inline-flex items-center gap-1 text-success font-medium",
		children: [/* @__PURE__ */ (0, X.jsx)(ue, {
			className: "size-3.5",
			strokeWidth: 2.5,
			"aria-hidden": "true"
		}), "Code ready"]
	}) : /* @__PURE__ */ (0, X.jsx)("span", {
		className: "type-caption-1 text-muted-foreground font-normal",
		children: "Valid 2 min"
	}));
	return d === "floating" ? /* @__PURE__ */ (0, X.jsxs)("div", {
		className: Y("grid w-full gap-1", m),
		children: [/* @__PURE__ */ (0, X.jsxs)("div", {
			className: "relative",
			children: [
				/* @__PURE__ */ (0, X.jsx)("input", {
					ref: h,
					id: e,
					type: "text",
					inputMode: "numeric",
					autoComplete: "one-time-code",
					size: Ed("0".repeat(i), a).length,
					"data-autofocus": o ? "" : void 0,
					maxLength: i + Math.floor((i - 1) / a),
					placeholder: " ",
					value: Ed(v, a),
					disabled: c,
					"aria-label": y,
					"aria-invalid": s || void 0,
					"aria-describedby": [p, u ? C : void 0].filter(Boolean).join(" ") || void 0,
					onPaste: (e) => {
						let t = Dd(e.clipboardData.getData("text"));
						if (!t) return;
						e.preventDefault();
						let n = e.currentTarget, o = Dd(Ed(v, a).slice(0, n.selectionStart ?? 0)).length, s = Dd(Ed(v, a).slice(0, n.selectionEnd ?? o)).length, c = (v.slice(0, o) + t + v.slice(s)).slice(0, i);
						g.current = {
							digits: c,
							caretDigits: Math.min(o + t.length, c.length)
						}, r(c);
					},
					onChange: (e) => {
						let t = e.target.value, n = Dd(t), o = Ed(v, a);
						if (n === v && v.length > 0 && t.length < o.length) {
							let n = e.target.selectionStart ?? t.length, i = Dd(t.slice(0, n)).length, a = "nativeEvent" in e && e.nativeEvent instanceof InputEvent && e.nativeEvent.inputType === "deleteContentForward" ? i : i - 1;
							if (a >= 0 && a < v.length) {
								let e = v.slice(0, a) + v.slice(a + 1);
								g.current = {
									digits: e,
									caretDigits: a
								}, r(e);
								return;
							}
						}
						let s = n.slice(0, i), c = e.target.selectionStart ?? t.length;
						g.current = {
							digits: s,
							caretDigits: Math.min(Dd(t.slice(0, c)).length, s.length)
						}, r(s);
					},
					className: Y("peer w-full px-3 pb-1 pt-5 type-callout font-numeric font-medium tabular-nums text-foreground caret-primary outline-none placeholder:text-transparent disabled:pointer-events-none disabled:opacity-50", _d.text, Cd({
						tone: f === "card" ? "flat" : "well",
						error: s,
						disabled: c,
						focusPseudo: "focus"
					}), !c && "pr-16", "focus:border-2 focus:border-primary")
				}),
				/* @__PURE__ */ (0, X.jsx)("label", {
					htmlFor: e,
					className: Y("pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 type-footnote transition-all duration-150", s ? "text-danger" : "text-muted-foreground", "peer-focus:top-2 peer-focus:translate-y-0 peer-focus:type-caption-2 peer-focus:font-medium", s ? "peer-focus:text-danger" : "peer-focus:text-primary", "peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:type-caption-2 peer-[:not(:placeholder-shown)]:font-medium", s && "peer-[:not(:placeholder-shown)]:text-danger"),
					children: y
				}),
				c ? null : /* @__PURE__ */ (0, X.jsx)("span", {
					className: "absolute right-3 top-1/2 flex -translate-y-1/2 items-center",
					children: b ? /* @__PURE__ */ (0, X.jsx)("button", {
						type: "button",
						"aria-label": "Clear code",
						onClick: E,
						className: "inline-flex h-7 shrink-0 items-center rounded px-2 type-footnote font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
						children: "Clear"
					}) : /* @__PURE__ */ (0, X.jsx)("button", {
						type: "button",
						onClick: T,
						className: "inline-flex h-7 shrink-0 items-center rounded px-2 type-footnote font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
						children: "Paste"
					})
				})
			]
		}), w]
	}) : /* @__PURE__ */ (0, X.jsxs)(Td, {
		htmlFor: e,
		label: y,
		labelTrailing: c ? void 0 : /* @__PURE__ */ (0, X.jsx)("span", {
			id: S,
			className: "shrink-0 tabular-nums",
			children: D
		}),
		error: s,
		className: Y("w-full", m),
		children: [/* @__PURE__ */ (0, X.jsxs)("div", {
			className: Y("flex items-center justify-between gap-3 px-3", _d.text, Cd({
				tone: f === "card" ? "surface" : "well",
				error: s,
				disabled: c
			})),
			onClick: () => h.current?.focus(),
			children: [/* @__PURE__ */ (0, X.jsx)("input", {
				ref: h,
				id: e,
				type: "text",
				inputMode: "numeric",
				autoComplete: "one-time-code",
				size: Ed("0".repeat(i), a).length,
				"data-autofocus": o ? "" : void 0,
				maxLength: i + Math.floor((i - 1) / a),
				placeholder: Ed("0".repeat(i), a),
				value: Ed(v, a),
				disabled: c,
				"aria-label": y,
				"aria-invalid": s || void 0,
				"aria-describedby": [
					p,
					S,
					u ? C : void 0
				].filter(Boolean).join(" ") || void 0,
				onPaste: (e) => {
					let t = Dd(e.clipboardData.getData("text"));
					if (!t) return;
					e.preventDefault();
					let n = e.currentTarget, o = Dd(Ed(v, a).slice(0, n.selectionStart ?? 0)).length, s = Dd(Ed(v, a).slice(0, n.selectionEnd ?? o)).length, c = (v.slice(0, o) + t + v.slice(s)).slice(0, i);
					g.current = {
						digits: c,
						caretDigits: Math.min(o + t.length, c.length)
					}, r(c);
				},
				onChange: (e) => {
					let t = e.target.value, n = Dd(t), o = Ed(v, a);
					if (n === v && v.length > 0 && t.length < o.length) {
						let n = e.target.selectionStart ?? t.length, i = Dd(t.slice(0, n)).length, a = "nativeEvent" in e && e.nativeEvent instanceof InputEvent && e.nativeEvent.inputType === "deleteContentForward" ? i : i - 1;
						if (a >= 0 && a < v.length) {
							let e = v.slice(0, a) + v.slice(a + 1);
							g.current = {
								digits: e,
								caretDigits: a
							}, r(e);
							return;
						}
					}
					let s = n.slice(0, i), c = e.target.selectionStart ?? t.length;
					g.current = {
						digits: s,
						caretDigits: Math.min(Dd(t.slice(0, c)).length, s.length)
					}, r(s);
				},
				className: "min-w-0 flex-1 bg-transparent type-callout font-numeric font-medium tabular-nums text-foreground caret-primary outline-none placeholder:text-text-tertiary"
			}), !c && (b ? /* @__PURE__ */ (0, X.jsx)("button", {
				type: "button",
				"aria-label": "Clear code",
				onClick: E,
				className: "inline-flex h-7 shrink-0 items-center rounded px-2 type-footnote font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
				children: "Clear"
			}) : /* @__PURE__ */ (0, X.jsx)("button", {
				type: "button",
				onClick: T,
				className: "inline-flex h-7 shrink-0 items-center rounded px-2 type-footnote font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
				children: "Paste"
			}))]
		}), w]
	});
}
// src/components/ui/floating-input.tsx
function Ad({ label: e, id: t, className: n, inputClassName: r, labelClassName: i, error: a, grouped: o = !1, flat: s = !1, clearable: c, trailing: l, ...u }) {
	let d = !u.disabled && !l && c !== !1 && typeof u.value == "string" && u.value.length > 0, f = () => {
		u.onChange?.({ target: { value: "" } }), t && document.getElementById(t)?.focus();
	};
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		className: Y("relative", n),
		children: [
			/* @__PURE__ */ (0, X.jsx)("input", {
				id: t,
				placeholder: " ",
				"aria-invalid": a || void 0,
				className: Y("peer w-full px-3 pb-1 pt-5 type-callout font-medium tabular-nums text-foreground outline-none placeholder:text-transparent disabled:pointer-events-none disabled:opacity-50", o ? _d.grouped : _d.text, o && "rounded-none", o && "px-4", Cd({
					tone: s ? "flat" : o ? "grouped" : "surface",
					error: a,
					focusPseudo: "focus"
				}), l || d ? "pr-12" : null, r),
				...u
			}),
			/* @__PURE__ */ (0, X.jsx)("label", {
				htmlFor: t,
				className: Y("pointer-events-none absolute top-1/2 -translate-y-1/2 type-footnote transition-all duration-150", o ? "left-4" : "left-3", a ? "text-danger" : "text-muted-foreground", "peer-focus:top-2 peer-focus:translate-y-0 peer-focus:type-caption-2 peer-focus:font-medium", a ? "peer-focus:text-danger" : "peer-focus:text-primary", "peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:type-caption-2 peer-[:not(:placeholder-shown)]:font-medium", a && "peer-[:not(:placeholder-shown)]:text-danger", i),
				children: e
			}),
			l ? /* @__PURE__ */ (0, X.jsx)("span", {
				className: Y("absolute top-1/2 flex -translate-y-1/2 items-center", o ? "right-4" : "right-3"),
				children: l
			}) : d ? /* @__PURE__ */ (0, X.jsx)("span", {
				className: Y("absolute top-1/2 flex -translate-y-1/2 items-center", o ? "right-4" : "right-3"),
				children: /* @__PURE__ */ (0, X.jsx)("button", {
					type: "button",
					"aria-label": `Clear ${e}`,
					onClick: f,
					className: "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-3 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
					children: /* @__PURE__ */ (0, X.jsx)(lt, {
						className: "size-5",
						"aria-hidden": "true"
					})
				})
			}) : null
		]
	});
}
// src/lib/bank-options.ts
var jd = [
	{
		name: "PKO Bank Polski",
		subtitle: "iPKO · Instant transfer",
		iconSrc: "../assets/cashier-slides/bank-logos/pkobp.svg"
	},
	{
		name: "mBank",
		subtitle: "Instant bank confirmation",
		iconSrc: "../assets/cashier-slides/bank-logos/mbank.svg"
	},
	{
		name: "ING Bank Śląski",
		subtitle: "Moje ING · Instant transfer",
		iconSrc: "../assets/cashier-slides/bank-logos/ing.svg"
	},
	{
		name: "Bank Pekao",
		subtitle: "Pekao24 · Instant transfer",
		iconSrc: "../assets/cashier-slides/bank-logos/pekao.svg"
	},
	{
		name: "Santander Bank Polska",
		subtitle: "Santander Internet",
		iconSrc: "../assets/cashier-slides/bank-logos/santander.svg"
	},
	{
		name: "Millennium Bank",
		subtitle: "Millenet",
		iconSrc: "../assets/cashier-slides/bank-logos/millennium.svg"
	},
	{
		name: "Alior Bank",
		subtitle: "Alior Online",
		iconSrc: "../assets/cashier-slides/bank-logos/alior.svg"
	},
	{
		name: "BNP Paribas",
		subtitle: "GOonline",
		iconSrc: "../assets/cashier-slides/bank-logos/bnp.svg"
	},
	{
		name: "Credit Agricole",
		subtitle: "CA24",
		iconSrc: "../assets/cashier-slides/bank-logos/credit-agricole.svg"
	}
], Md = {
	...Object.fromEntries(jd.map((e) => [e.name, {
		iconSrc: e.iconSrc,
		subtitle: e.subtitle
	}])),
	ING: {
		iconSrc: "../assets/cashier-slides/bank-logos/ing.svg",
		subtitle: "Moje ING"
	},
	Santander: {
		iconSrc: "../assets/cashier-slides/bank-logos/santander.svg",
		subtitle: "Santander Internet"
	},
	"Other bank": { subtitle: "Select your Polish bank on redirect" }
};
function Nd(e) {
	return Md[e]?.iconSrc;
}
function Pd(e) {
	return e.map((e) => {
		let t = Md[e];
		return {
			value: e,
			label: e,
			subtitle: t?.subtitle,
			iconSrc: t?.iconSrc
		};
	});
}
function Fd(e) {
	return e.map((e) => {
		let t = Md[e.name];
		return {
			value: e.id,
			label: e.name,
			subtitle: t?.subtitle,
			iconSrc: t?.iconSrc
		};
	});
}
// src/lib/iban.ts
function Id(e, t = !1) {
	let n = e.replace(/\s/g, "").toUpperCase();
	if (!(t ? /^PL\d{26}$/ : /^(PL\d{26}|DE\d{18})$/).test(n)) return !1;
	let r = n.slice(4) + n.slice(0, 4), i = 0n;
	for (let e of r) {
		let t = /[0-9]/.test(e) ? e : String(e.charCodeAt(0) - 55);
		for (let e of t) i = (i * 10n + BigInt(e)) % 97n;
	}
	return i === 1n;
}
// src/components/cashier-ds/money.ts
var Ld = {
	JPY: 0,
	KRW: 0,
	VND: 0,
	CLP: 0,
	ISK: 0,
	XOF: 0,
	XAF: 0,
	XPF: 0,
	PYG: 0,
	RWF: 0,
	UGX: 0,
	VUV: 0,
	KMF: 0,
	DJF: 0,
	GNF: 0,
	BIF: 0,
	EUR: 2,
	USD: 2,
	GBP: 2,
	PLN: 2,
	UAH: 2,
	TRY: 2,
	BRL: 2,
	INR: 2,
	NGN: 2,
	ZAR: 2,
	SEK: 2,
	NOK: 2,
	DKK: 2,
	CZK: 2,
	HUF: 2,
	BHD: 3,
	IQD: 3,
	JOD: 3,
	KWD: 3,
	LYD: 3,
	OMR: 3,
	TND: 3,
	CLF: 4
};
function Rd(e) {
	return Ld[e?.toUpperCase() ?? ""] ?? 2;
}
function zd(e, t) {
	let n = 10 ** t;
	return Math.round((e + 2 ** -52) * n) / n;
}
var Bd = /* @__PURE__ */ new Map();
function Vd(e) {
	let t = Bd.get(e);
	if (t) return t;
	let n = new Intl.NumberFormat(e).formatToParts(12345.6), r = {
		decimal: n.find((e) => e.type === "decimal")?.value ?? ".",
		group: n.find((e) => e.type === "group")?.value ?? ","
	};
	return Bd.set(e, r), r;
}
function Hd(e) {
	return e.toUpperCase() === "PLN" ? "code" : "narrowSymbol";
}
function Ud(e, t = "USD", n = "en-US", r = {}) {
	let i = Rd(t), a = r.showDecimals ?? !Number.isInteger(e);
	return new Intl.NumberFormat(n, {
		style: "currency",
		currency: t,
		currencyDisplay: Hd(t),
		useGrouping: "always",
		minimumFractionDigits: a ? i : 0,
		maximumFractionDigits: i
	}).format(e);
}
function Wd(e, t = "pl-PL") {
	return new Intl.NumberFormat(t, { useGrouping: "always" }).format(e);
}
function Gd(e, t = "USD", n = "en-US") {
	let r = Rd(t), i = zd(e, r), a = Number.isInteger(i);
	return new Intl.NumberFormat(n, {
		style: "currency",
		currency: t,
		currencyDisplay: "code",
		useGrouping: "always",
		minimumFractionDigits: a ? 0 : r,
		maximumFractionDigits: r
	}).format(i);
}
function Kd(e, t = "en-US", n = 2) {
	let r = e.replace(/[\s\u00a0\u202f']/g, "").replace(/[^\d.,]/g, "");
	if (!r) return "";
	let { decimal: i, group: a } = Vd(t);
	if (i === a) return r.replace(/[.,]/g, "").slice(0, 9);
	let o = r.lastIndexOf(i), s = r.lastIndexOf(a), c = Math.max(o, s);
	if (c === -1) return r.slice(0, 9);
	let l = r.slice(0, c), u = r.slice(c + 1).replace(/[^\d]/g, "");
	if (r[c] === i) {
		let e = l.replace(/[.,]/g, "");
		return e.length > 9 ? e.slice(0, 9) : !e && !u ? "0." : u ? `${e || "0"}.${u.slice(0, n)}` : `${e || "0"}.`;
	}
	let d = l.replace(/[.,]/g, "");
	return !d && !u ? "0." : u.length === 3 && n < 3 ? `${d}${u}`.slice(0, 9) : u.length <= n ? `${d || "0"}.${u}` : `${d}${u}`.slice(0, 9);
}
function qd(e, t = "en-US", n = 2) {
	let r = Kd(e, t, n), i = Number(r);
	return Number.isFinite(i) ? i : 0;
}
// src/components/cashier-ds/primitives.tsx
var Jd = (0, _.createContext)(null);
function Yd({ children: e, showGlow: t = !1, className: n, label: r = "Cashier" }) {
	let [i, a] = (0, _.useState)(null);
	return /* @__PURE__ */ (0, X.jsx)(Jd.Provider, {
		value: i,
		children: /* @__PURE__ */ (0, X.jsx)("section", {
			ref: a,
			"data-cashier-surface": "",
			"aria-label": r,
			style: t ? { backgroundImage: "var(--surface-glow)" } : void 0,
			className: Y("relative flex h-[760px] w-full max-w-[420px] flex-col overflow-hidden rounded-sheet bg-background bg-no-repeat text-foreground shadow-[var(--surface-shadow)] dark:ring-1 dark:ring-hairline", n),
			children: e
		})
	});
}
function Xd({ label: e, children: t, className: n, ...r }) {
	return /* @__PURE__ */ (0, X.jsx)("button", {
		type: "button",
		"data-icon-button": "",
		"aria-label": e,
		className: Y("relative flex size-9 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface-1 text-foreground/80 transition-[background-color,box-shadow,color,transform] duration-150 before:absolute before:-inset-1 before:content-[''] hover:bg-surface-2 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-95 disabled:pointer-events-none disabled:opacity-40 dark:border dark:border-hairline dark:bg-transparent dark:hover:border-hairline-strong dark:hover:bg-foreground/[0.04]", n),
		...r,
		children: t
	});
}
function Zd({ title: e, titleBadge: t, titleVisual: n, subtitle: r, subtitleHidden: i = !1, onBack: a, onClose: o, leading: s, trailing: c, seamless: l = !1, titleRef: u, className: d }) {
	let f = !!o, p = !!(a || s);
	return /* @__PURE__ */ (0, X.jsxs)("header", {
		className: Y("relative z-10 flex shrink-0 items-center justify-between border-b px-5 transition-[background-color,border-color,box-shadow] duration-150", "h-16", l ? "border-transparent bg-transparent" : "border-hairline bg-background/85 backdrop-blur-xl", d),
		children: [
			p ? /* @__PURE__ */ (0, X.jsxs)("div", {
				className: "relative z-10 flex shrink-0 items-center gap-2",
				children: [
					a ? /* @__PURE__ */ (0, X.jsx)(Xd, {
						label: "Go back",
						onClick: a,
						children: /* @__PURE__ */ (0, X.jsx)(pe, {
							className: "size-5",
							"aria-hidden": "true"
						})
					}) : null,
					s,
					!f && o ? /* @__PURE__ */ (0, X.jsx)(Xd, {
						label: "Close",
						onClick: o,
						children: /* @__PURE__ */ (0, X.jsx)(lt, {
							className: "size-[15px]",
							"aria-hidden": "true"
						})
					}) : null
				]
			}) : /* @__PURE__ */ (0, X.jsx)("span", {
				className: "size-9 shrink-0",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, X.jsxs)("div", {
				className: Y("pointer-events-none absolute left-1/2 top-1/2 flex max-w-[calc(100%-6.5rem)] -translate-x-1/2 flex-col items-center text-center transition-transform duration-150 ease-out motion-reduce:transition-none", i ? "-translate-y-[calc(50%-10px)]" : "-translate-y-1/2"),
				children: [/* @__PURE__ */ (0, X.jsxs)("div", {
					className: "inline-flex max-w-full items-center justify-center gap-1.5",
					children: [t ? /* @__PURE__ */ (0, X.jsx)("span", {
						className: "inline-flex h-6 w-[38px] shrink-0 items-center justify-center [&>*]:origin-center [&>*]:scale-[0.82]",
						"aria-hidden": "true",
						children: t
					}) : null, /* @__PURE__ */ (0, X.jsx)("h1", {
						ref: u,
						tabIndex: u ? -1 : void 0,
						className: Y(n ? "flex items-center justify-center leading-none" : "type-headline max-w-full truncate font-semibold", u && "outline-none"),
						children: n ? /* @__PURE__ */ (0, X.jsxs)("span", {
							className: "inline-flex min-h-7 items-center justify-center",
							children: [/* @__PURE__ */ (0, X.jsx)("span", {
								className: "sr-only",
								children: e
							}), n]
						}) : e
					})]
				}), r ? /* @__PURE__ */ (0, X.jsx)("div", {
					inert: i || void 0,
					className: Y("mt-1 h-4 max-w-full truncate type-caption-1 tabular-nums text-muted-foreground transition-opacity duration-150 motion-reduce:transition-none", i ? "pointer-events-none opacity-0" : "pointer-events-auto opacity-100"),
					children: r
				}) : null]
			}),
			(c || f) && /* @__PURE__ */ (0, X.jsxs)("div", {
				className: "relative z-10 flex shrink-0 items-center gap-2",
				children: [c, f && o ? /* @__PURE__ */ (0, X.jsx)(Xd, {
					label: "Close",
					onClick: o,
					children: /* @__PURE__ */ (0, X.jsx)(lt, {
						className: "size-[15px]",
						"aria-hidden": "true"
					})
				}) : null]
			})
		]
	});
}
function Qd({ open: e, title: t, description: n, headerContent: r, headerRight: i, headerBackground: a, headerSeamless: o = !1, titleAlign: s = "left", onClose: c, children: l, footer: u, compact: d = !1, className: f }) {
	let p = (0, _.useContext)(Jd), m = (0, _.useRef)(null), h = (0, _.useRef)(c);
	if ((0, _.useEffect)(() => {
		h.current = c;
	}, [c]), (0, _.useEffect)(() => {
		if (!e) return;
		document.activeElement instanceof HTMLElement && document.activeElement, m.current?.querySelector("[data-autofocus]:not([disabled])");
		let t = (e) => {
			e.key === "Escape" && (e.preventDefault(), h.current());
		};
		return document.addEventListener("keydown", t), () => {
			document.removeEventListener("keydown", t);
		};
	}, [e]), !e) return null;
	let g = () => Array.from(m.current?.querySelectorAll("button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])") ?? []), v = /* @__PURE__ */ (0, X.jsxs)("div", {
		className: "absolute inset-0 z-30 flex flex-col justify-end",
		children: [/* @__PURE__ */ (0, X.jsx)("div", {
			"aria-hidden": "true",
			onClick: c,
			className: "absolute inset-0 bg-bg-scrim backdrop-blur-[3px] transition-opacity duration-300"
		}), /* @__PURE__ */ (0, X.jsxs)("div", {
			ref: m,
			role: "dialog",
			"aria-modal": "true",
			"aria-label": t,
			onKeyDown: (e) => {
				if (e.key !== "Tab") return;
				let t = g();
				if (t.length === 0) return;
				let n = t[0], r = t[t.length - 1];
				e.shiftKey && document.activeElement === n ? (e.preventDefault(), r?.dataset?.noFocus) : !e.shiftKey && document.activeElement === r && (e.preventDefault(), n?.dataset?.noFocus);
			},
			className: Y("relative z-10 flex max-h-[86%] flex-col overflow-hidden rounded-t-sheet border-t border-hairline bg-surface-1 shadow-[var(--shadow-sheet)] animate-in slide-in-from-bottom-6 duration-300 ease-out motion-reduce:animate-none dark:border-t dark:border-hairline-strong", d ? "min-h-0" : "min-h-[var(--sheet-min-h,46%)]", f),
			children: [
				a ? /* @__PURE__ */ (0, X.jsx)("span", {
					"aria-hidden": "true",
					style: { backgroundImage: a },
					className: Y("pointer-events-none absolute inset-x-0 top-0 rounded-t-sheet", s === "center" && r ? "h-20" : "h-16")
				}) : null,
				s === "center" ? /* @__PURE__ */ (0, X.jsx)("div", {
					className: Y("relative z-[1] flex shrink-0 items-center px-5", r ? "pt-5 pb-1" : "h-14", !a && !o && "border-b border-hairline"),
					children: /* @__PURE__ */ (0, X.jsxs)("div", {
						className: "relative flex w-full items-center justify-center",
						children: [r ? /* @__PURE__ */ (0, X.jsx)("div", {
							className: "flex max-w-[calc(100%-5.5rem)] items-center justify-center",
							children: r
						}) : /* @__PURE__ */ (0, X.jsx)("h2", {
							className: "type-headline max-w-[calc(100%-5.5rem)] truncate text-center font-semibold",
							children: t
						}), /* @__PURE__ */ (0, X.jsx)(Xd, {
							label: `Close ${t}`,
							onClick: c,
							className: Y("absolute right-0", r ? "-top-1.5" : "top-1/2 -translate-y-1/2", a && "bg-surface-1 dark:bg-surface-2"),
							children: /* @__PURE__ */ (0, X.jsx)(lt, {
								className: "size-[15px]",
								"aria-hidden": "true"
							})
						})]
					})
				}) : /* @__PURE__ */ (0, X.jsxs)("div", {
					className: Y("relative z-[1] flex shrink-0 justify-between gap-3 px-5", n ? "items-start py-3" : "h-14 items-center", !a && !o && "border-b border-hairline"),
					children: [r ? /* @__PURE__ */ (0, X.jsx)("div", {
						className: "flex min-w-0 flex-1 items-center",
						children: r
					}) : /* @__PURE__ */ (0, X.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, X.jsx)("h2", {
							className: "type-title-3 truncate font-semibold",
							children: t
						}), n ? /* @__PURE__ */ (0, X.jsx)("p", {
							className: "type-footnote mt-0.5 text-pretty text-muted-foreground font-normal",
							children: n
						}) : null]
					}), /* @__PURE__ */ (0, X.jsxs)("div", {
						className: "flex shrink-0 items-center gap-2",
						children: [i, /* @__PURE__ */ (0, X.jsx)(Xd, {
							label: `Close ${t}`,
							onClick: c,
							className: Y(a && "bg-surface-1 dark:bg-surface-2"),
							children: /* @__PURE__ */ (0, X.jsx)(lt, {
								className: "size-[15px]",
								"aria-hidden": "true"
							})
						})]
					})]
				}),
				/* @__PURE__ */ (0, X.jsx)("div", {
					className: Y("relative z-[1] min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-5", s === "center" && r ? "pt-3" : "pt-4", u ? "pb-5" : "pb-6"),
					children: l
				}),
				u ? /* @__PURE__ */ (0, X.jsx)("div", {
					className: "relative z-[1] shrink-0 border-t border-hairline bg-surface-1 px-5 pt-4 pb-5",
					children: u
				}) : null
			]
		})]
	});
	return p ? (0, Lo.createPortal)(v, p) : v;
}
var $d = J("inline-flex items-center justify-center rounded-[var(--radius-button,999px)] transition-[background-color,color,transform,opacity] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.985] disabled:pointer-events-none disabled:bg-[var(--button-bg-disabled)] disabled:text-text-tertiary", {
	variants: {
		variant: {
			primary: "bg-[var(--button-bg-primary)] font-medium text-[var(--button-text-primary)] hover:bg-[var(--button-bg-primary-hover)] active:bg-[var(--button-bg-primary-hover)]",
			secondary: "bg-[var(--button-bg-secondary)] font-medium text-[var(--button-text-secondary)] hover:bg-[var(--button-bg-secondary-hover)] dark:ring-1 dark:ring-hairline",
			support: "bg-white font-medium text-[var(--button-text-secondary)] ring-1 ring-hairline hover:bg-[var(--button-bg-secondary)] dark:bg-[var(--button-bg-secondary)] dark:hover:bg-[var(--button-bg-secondary-hover)] dark:ring-hairline",
			ghost: "bg-surface-1/80 font-medium text-foreground ring-1 ring-hairline hover:bg-surface-2 dark:bg-surface-2/60 dark:hover:bg-surface-2",
			danger: "bg-danger-surface font-medium text-danger hover:bg-danger/20"
		},
		size: {
			lg: "h-[50px] gap-2 px-5 type-callout",
			md: "h-11 gap-2 px-4 type-subheadline",
			sm: "h-9 gap-1.5 px-3 type-footnote"
		},
		fullWidth: {
			true: "w-full",
			false: "w-auto"
		}
	},
	defaultVariants: {
		variant: "primary",
		size: "lg",
		fullWidth: !0
	}
});
function ef({ className: e, variant: t, size: n, fullWidth: r, loading: i = !1, loadingLabel: a = "Processing…", leadingIcon: o, trailingIcon: s, children: c, disabled: l, ...u }) {
	let d = n ?? "lg", f = Y("flex shrink-0 items-center justify-center [&>svg]:size-full", d === "lg" ? "size-5" : d === "md" ? "size-[18px]" : "size-4");
	return /* @__PURE__ */ (0, X.jsx)("button", {
		type: "button",
		"aria-busy": i || void 0,
		disabled: l || i,
		className: Y($d({
			variant: t,
			size: d,
			fullWidth: r
		}), e),
		...u,
		children: i ? /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)("span", {
			className: f,
			children: /* @__PURE__ */ (0, X.jsx)(ze, {
				className: "animate-spin motion-reduce:animate-none",
				"aria-hidden": "true"
			})
		}), /* @__PURE__ */ (0, X.jsx)("span", { children: a })] }) : /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [
			o ? /* @__PURE__ */ (0, X.jsx)("span", {
				className: f,
				children: o
			}) : null,
			c,
			s ? /* @__PURE__ */ (0, X.jsx)("span", {
				className: f,
				children: s
			}) : null
		] })
	});
}
function tf({ label: e = "Contact support", variant: t = "secondary", size: n, className: r, ...i }) {
	return /* @__PURE__ */ (0, X.jsx)(ef, {
		variant: t === "secondary" ? "support" : t,
		size: n ?? "lg",
		leadingIcon: /* @__PURE__ */ (0, X.jsx)(Ue, { "aria-hidden": "true" }),
		className: r,
		...i,
		children: /* @__PURE__ */ (0, X.jsx)("span", { children: e })
	});
}
function nf({ provider: e, disabled: t, className: n, ...r }) {
	let i = e === "applepay";
	return /* @__PURE__ */ (0, X.jsx)("button", {
		type: "button",
		disabled: t,
		"aria-label": i ? "Pay with Apple Pay" : "Pay with Google Pay",
		className: Y("inline-flex h-[50px] w-full items-center justify-center gap-1.5 rounded-full px-5 font-medium transition-[background-color,color,transform,opacity] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.985]", "bg-[#000000] text-[#FFFFFF] hover:bg-[#1A1A1A] active:bg-[#1A1A1A]", "dark:bg-[#FFFFFF] dark:text-[#000000] dark:hover:bg-[#EAEAEA] dark:active:bg-[#EAEAEA]", "disabled:pointer-events-none disabled:bg-surface-3 disabled:text-muted-foreground disabled:dark:bg-surface-3 disabled:dark:text-muted-foreground", n),
		...r,
		children: i ? /* @__PURE__ */ (0, X.jsxs)("span", {
			className: "type-callout inline-flex items-center gap-1.5 font-semibold",
			children: [/* @__PURE__ */ (0, X.jsx)("span", { children: "Pay with" }), /* @__PURE__ */ (0, X.jsxs)("span", {
				className: "inline-flex items-center gap-[2px]",
				children: [/* @__PURE__ */ (0, X.jsx)("span", {
					className: "inline-flex h-[18px] items-start pb-[2px]",
					children: /* @__PURE__ */ (0, X.jsx)("svg", {
						"aria-hidden": "true",
						viewBox: "0 0 14 17",
						className: "h-[16px] w-[13px] fill-current",
						children: /* @__PURE__ */ (0, X.jsx)("path", { d: "M11.67 9.02c-.02-1.88 1.54-2.79 1.61-2.83-.88-1.29-2.25-1.46-2.73-1.48-1.15-.12-2.27.69-2.86.69-.59 0-1.49-.67-2.46-.65-1.25.02-2.41.74-3.06 1.87-1.32 2.29-.34 5.66.93 7.51.63.91 1.37 1.92 2.34 1.88.94-.04 1.3-.6 2.44-.6 1.13 0 1.46.6 2.45.58 1.02-.02 1.66-.92 2.27-1.83.72-1.05 1.01-2.08 1.03-2.13-.02-.01-1.95-.75-1.96-3.01ZM9.8 3.47c.52-.63.87-1.5.77-2.38-.75.03-1.66.5-2.19 1.13-.47.55-.89 1.44-.78 2.29.84.07 1.69-.42 2.2-1.04Z" })
					})
				}), /* @__PURE__ */ (0, X.jsx)("span", { children: "Pay" })]
			})]
		}) : /* @__PURE__ */ (0, X.jsxs)("span", {
			className: "type-callout inline-flex items-center gap-1.5 font-semibold",
			children: [/* @__PURE__ */ (0, X.jsx)("span", { children: "Pay with" }), /* @__PURE__ */ (0, X.jsxs)("span", {
				className: "inline-flex items-center gap-[3px]",
				children: [/* @__PURE__ */ (0, X.jsxs)("svg", {
					"aria-hidden": "true",
					viewBox: "0 0 18 18",
					className: "size-[17px]",
					children: [
						/* @__PURE__ */ (0, X.jsx)("path", {
							fill: "#4285F4",
							d: "M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62Z"
						}),
						/* @__PURE__ */ (0, X.jsx)("path", {
							fill: "#34A853",
							d: "M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.33-1.58-5.04-3.71H.96v2.33A9 9 0 0 0 9 18Z"
						}),
						/* @__PURE__ */ (0, X.jsx)("path", {
							fill: "#FBBC05",
							d: "M3.96 10.71A5.41 5.41 0 0 1 3.68 9c0-.59.1-1.17.28-1.71V4.96H.96a9 9 0 0 0 0 8.08l3-2.33Z"
						}),
						/* @__PURE__ */ (0, X.jsx)("path", {
							fill: "#EA4335",
							d: "M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .96 4.96l3 2.33C4.67 5.16 6.66 3.58 9 3.58Z"
						})
					]
				}), /* @__PURE__ */ (0, X.jsx)("span", { children: "Pay" })]
			})]
		})
	});
}
function rf(e) {
	let t = e.trim(), n = /^([+\-\u2212]?)([^\d+\-\u2212]*)([\d\s\u00a0\u202f]+(?:[.,]\d+)?)([^\d]*)$/.exec(t);
	if (!n) return null;
	let [, r = "", i = "", a = "", o = ""] = n, s = r === "-" ? "−" : r, c = i.trim(), l = o.trim(), u = /^([\d\s\u00a0\u202f]+)([.,]\d{1,4})$/.exec(a.trim());
	return {
		sign: s,
		prefix: c,
		whole: u ? u[1] : a.trim(),
		fraction: u ? u[2] : "",
		suffix: l
	};
}
function af({ tone: e = "accent", size: t = "sm", direction: n = "right", rotated: r = !1, disabled: i = !1, className: a, children: o, ...s }) {
	let c = n === "down" ? z : he;
	return /* @__PURE__ */ (0, X.jsxs)("button", {
		type: "button",
		disabled: i,
		className: Y("inline-flex items-center gap-1 rounded transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-45 hover:opacity-80", t === "sm" ? "py-[3px] type-footnote font-semibold" : "py-1 type-subheadline font-semibold", "text-primary-text", a),
		...s,
		children: [/* @__PURE__ */ (0, X.jsx)("span", { children: o }), /* @__PURE__ */ (0, X.jsx)(c, {
			className: Y(t === "sm" ? "size-3.5" : "size-4", n === "down" && r && "rotate-180"),
			"aria-hidden": "true"
		})]
	});
}
function of({ value: e, size: t = "card", muted: n = !1, inheritColor: r = !1, quietDecimals: i, className: a }) {
	let o = rf(e), s = i ?? (t === "display" || t === "hero"), c = t === "display" || t === "hero" ? "type-large-title font-numeric font-bold tabular-nums" : t === "title2" ? "type-title-2 font-numeric font-bold tabular-nums" : t === "card" ? "type-callout font-numeric font-semibold tabular-nums" : "type-subheadline font-numeric font-semibold tabular-nums", l = n ? "text-text-tertiary" : r ? "" : "text-foreground";
	if (!o) return /* @__PURE__ */ (0, X.jsx)("span", {
		className: Y(c, l, a),
		children: e
	});
	let u = n ? "" : s ? t === "hero" || t === "display" ? r ? "opacity-65" : "text-money-secondary" : r ? "type-money-fraction-sm font-medium opacity-65" : "type-money-fraction-sm font-medium text-text-tertiary" : "", d = t === "display" || t === "hero" ? "type-money-currency-xl font-semibold" : t === "card" ? "type-money-currency-card" : "type-money-currency-inline", f = n ? "text-text-tertiary" : r ? "opacity-70" : t === "display" || t === "hero" ? "text-money-secondary" : "text-muted-foreground";
	return /* @__PURE__ */ (0, X.jsxs)("span", {
		className: Y("inline-flex items-baseline whitespace-nowrap", c, l, a),
		children: [
			o.sign ? /* @__PURE__ */ (0, X.jsx)("span", {
				className: "mr-[0.04em]",
				children: o.sign
			}) : null,
			o.prefix ? /* @__PURE__ */ (0, X.jsx)("span", {
				className: Y("mr-[0.08em] font-medium", d, f),
				children: o.prefix
			}) : null,
			/* @__PURE__ */ (0, X.jsx)("span", { children: o.whole }),
			o.fraction ? /* @__PURE__ */ (0, X.jsx)("span", {
				className: u,
				children: o.fraction
			}) : null,
			o.suffix ? /* @__PURE__ */ (0, X.jsx)("span", {
				className: Y(t === "hero" || t === "display" ? "ml-[0.18em]" : "ml-[0.2em]", "font-medium", d, f),
				children: o.suffix
			}) : null
		]
	});
}
function sf({ value: e, muted: t = !1, label: n = "Amount", input: r, subline: i, className: a }) {
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		className: Y("relative min-w-0", r && "rounded-control px-4 py-3 ring-1 ring-hairline focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-4 focus-within:ring-offset-background", a),
		children: [
			/* @__PURE__ */ (0, X.jsx)("p", {
				"aria-live": "polite",
				"aria-atomic": "true",
				children: /* @__PURE__ */ (0, X.jsx)(of, {
					value: e,
					size: "display",
					muted: t
				})
			}),
			i ? /* @__PURE__ */ (0, X.jsx)("p", {
				className: "type-caption-1 mt-1.5 text-muted-foreground font-normal",
				children: i
			}) : null,
			/* @__PURE__ */ (0, X.jsx)("span", {
				className: "sr-only",
				children: n
			}),
			r
		]
	});
}
function cf({ onDigit: e, onDecimal: t, onBackspace: n, disabled: r = !1, decimalLabel: i = ".", compact: a = !1, className: o }) {
	return /* @__PURE__ */ (0, X.jsx)("div", {
		role: "group",
		"aria-label": "Amount keypad",
		className: Y("grid grid-cols-3 gap-1", o),
		children: [
			"1",
			"2",
			"3",
			"4",
			"5",
			"6",
			"7",
			"8",
			"9",
			".",
			"0",
			"backspace"
		].map((o) => o === "backspace" ? /* @__PURE__ */ (0, X.jsx)("button", {
			type: "button",
			"aria-label": "Delete last digit",
			disabled: r,
			onMouseDown: (e) => e.preventDefault(),
			onClick: n,
			className: Y("flex items-center justify-center rounded-control text-foreground transition-colors hover:bg-surface-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:bg-surface-2 disabled:pointer-events-none disabled:opacity-40", a ? "h-11" : "h-14"),
			children: /* @__PURE__ */ (0, X.jsx)(we, {
				className: "size-6",
				"aria-hidden": "true"
			})
		}, o) : /* @__PURE__ */ (0, X.jsx)("button", {
			type: "button",
			"aria-label": o === "." ? "Decimal separator" : o,
			disabled: r,
			onMouseDown: (e) => e.preventDefault(),
			onClick: () => o === "." ? t() : e(o),
			className: Y("flex items-center justify-center rounded-control type-title-1 font-numeric font-bold tabular-nums text-foreground transition-colors hover:bg-surface-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:bg-surface-2 disabled:pointer-events-none disabled:opacity-40", a ? "h-11" : "h-14"),
			children: o === "." ? i : o
		}, o))
	});
}
function lf({ id: e, label: t, value: n, currency: r, locale: i = "pl-PL", error: a = !1, flat: o = !1, ungrouped: s = !1, describedBy: c, onChange: l, onFocus: u, onBlur: d, disabled: f }) {
	let [p, m] = (0, _.useState)(!1), h = Number(n), g = (n.split(".")[1] ?? "").length, v = p || s || !n || !Number.isFinite(h) ? n : new Intl.NumberFormat(i, {
		useGrouping: !0,
		minimumFractionDigits: g,
		maximumFractionDigits: Math.max(g, 2)
	}).format(h);
	return /* @__PURE__ */ (0, X.jsx)(Ad, {
		id: e,
		label: t,
		"aria-label": `${t}, in ${r}`,
		inputMode: "decimal",
		autoComplete: "off",
		error: a,
		"aria-invalid": a,
		"aria-describedby": c,
		value: v,
		onFocus: () => {
			m(!0), u?.();
		},
		onBlur: () => {
			m(!1), d?.();
		},
		disabled: f,
		onChange: (e) => l(Kd(e.target.value, i, Rd(r))),
		flat: o,
		inputClassName: "h-14 pt-5 type-title-2 font-numeric font-bold tabular-nums",
		trailing: /* @__PURE__ */ (0, X.jsx)("span", {
			className: "pointer-events-none type-footnote font-numeric font-medium text-muted-foreground tabular-nums",
			"aria-hidden": "true",
			children: r
		})
	});
}
function uf({ amounts: e, format: t = (e) => Wd(e, "pl-PL"), value: n, onSelect: r, surface: i = "default", className: a }) {
	return /* @__PURE__ */ (0, X.jsx)("div", {
		role: "group",
		"aria-label": "Quick amounts",
		className: Y("grid min-w-0 gap-1", a),
		style: { gridTemplateColumns: `repeat(${Math.max(1, e.length)}, minmax(0, ${e.length === 1 ? "132px" : "1fr"}))` },
		children: e.map((e) => /* @__PURE__ */ (0, X.jsx)("button", {
			type: "button",
			"aria-pressed": n === e,
			onClick: () => r(e),
			className: Y("h-9 min-w-0 flex-1 truncate rounded-[var(--radius-button,999px)] px-3 type-footnote font-numeric tabular-nums transition-[background-color,color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.985]", n === e ? "bg-primary font-semibold text-primary-foreground" : i === "card" ? "bg-surface-1 font-semibold text-foreground hover:bg-surface-3 dark:bg-surface-3 dark:hover:bg-white/[0.12]" : "border border-transparent bg-well font-medium text-foreground hover:bg-well-strong"),
			children: t(e)
		}, e))
	});
}
function df({ name: e, onClick: t, className: n }) {
	return /* @__PURE__ */ (0, X.jsxs)("button", {
		type: "button",
		onClick: t,
		className: Y("flex h-14 w-full items-center justify-between gap-3 rounded-control px-3 text-left transition-colors hover:bg-surface-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", n),
		children: [/* @__PURE__ */ (0, X.jsx)("span", {
			className: "type-callout font-medium",
			children: e
		}), /* @__PURE__ */ (0, X.jsx)(z, {
			className: "size-5 text-text-tertiary",
			"aria-hidden": "true"
		})]
	});
}
function ff({ label: e, children: t, className: n }) {
	return /* @__PURE__ */ (0, X.jsx)("div", {
		role: "radiogroup",
		"aria-label": e,
		onKeyDown: (e) => {
			if (![
				"ArrowDown",
				"ArrowRight",
				"ArrowUp",
				"ArrowLeft",
				"Home",
				"End"
			].includes(e.key)) return;
			let t = Array.from(e.currentTarget.querySelectorAll("[role=\"radio\"]:not([disabled])"));
			if (t.length === 0) return;
			let n = t.findIndex((e) => e === document.activeElement), r = t.length - 1, i;
			i = e.key === "Home" ? 0 : e.key === "End" ? r : e.key === "ArrowDown" || e.key === "ArrowRight" ? n < r ? n + 1 : 0 : n > 0 ? n - 1 : r, e.preventDefault(), t[i]?.dataset?.noFocus;
		},
		className: Y("grid min-w-0 grid-cols-1 gap-2", n),
		children: t
	});
}
function pf({ selected: e = !1, shape: t = "circle", className: n }) {
	let r = t === "circle" ? "rounded-full" : "rounded-chip";
	return e ? /* @__PURE__ */ (0, X.jsx)("span", {
		className: Y("flex size-[26px] shrink-0 items-center justify-center bg-primary text-primary-foreground transition-colors", r, n),
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, X.jsx)(ue, {
			className: "size-4",
			strokeWidth: 2.5
		})
	}) : /* @__PURE__ */ (0, X.jsx)("span", {
		className: Y("size-[26px] shrink-0 border-[1.3px] border-hairline-strong bg-surface-1 transition-colors dark:border-hairline-strong dark:bg-transparent", r, n),
		"aria-hidden": "true"
	});
}
function mf({ checked: e = !1, onCheckedChange: t, disabled: n, onClick: r, className: i, ...a }) {
	return /* @__PURE__ */ (0, X.jsx)("button", {
		type: "button",
		role: "switch",
		"aria-checked": e,
		disabled: n,
		onClick: (n) => {
			t?.(!e), r?.(n);
		},
		className: Y("relative h-7 w-11 shrink-0 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-2 disabled:pointer-events-none disabled:opacity-45", e ? "bg-primary" : "bg-hairline-strong dark:bg-surface-3 dark:ring-1 dark:ring-hairline-strong", i),
		...a,
		children: /* @__PURE__ */ (0, X.jsx)("span", {
			"aria-hidden": "true",
			className: Y("absolute top-[3px] size-[22px] rounded-full bg-white shadow transition-all", e ? "left-[19px]" : "left-[3px]")
		})
	});
}
function hf({ title: e, action: t, children: n, className: r }) {
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		className: Y("grid gap-3 rounded-card bg-surface-2 p-4", r),
		children: [e || t ? /* @__PURE__ */ (0, X.jsxs)("div", {
			className: "flex items-center justify-between gap-2",
			children: [e ? /* @__PURE__ */ (0, X.jsx)("h3", {
				"data-section-label": !0,
				className: "type-footnote font-medium text-muted-foreground",
				children: e
			}) : /* @__PURE__ */ (0, X.jsx)("span", {}), t]
		}) : null, n]
	});
}
function gf({ id: e, label: t, description: n, checked: r = !1, disabled: i = !1, onCheckedChange: a, variant: o = "card", className: s }) {
	let c = `${e}-label`;
	return /* @__PURE__ */ (0, X.jsx)("div", {
		className: Y(o === "card" ? "rounded-card bg-surface-2 px-4 py-3" : "-mx-4 mt-2 border-t border-hairline px-4 pt-4", s),
		children: /* @__PURE__ */ (0, X.jsxs)("div", {
			className: "flex items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, X.jsxs)("label", {
				id: c,
				htmlFor: e,
				className: Y("grid min-w-0 flex-1 select-none gap-1", i ? "cursor-not-allowed opacity-60" : "cursor-pointer"),
				children: [/* @__PURE__ */ (0, X.jsx)("span", {
					className: "type-footnote text-muted-foreground font-semibold",
					children: t
				}), n ? /* @__PURE__ */ (0, X.jsx)("span", {
					className: "type-caption-1 text-muted-foreground font-normal",
					children: n
				}) : null]
			}), /* @__PURE__ */ (0, X.jsx)(mf, {
				id: e,
				checked: !i && r,
				disabled: i,
				onCheckedChange: (e) => {
					i || a?.(e);
				},
				"aria-labelledby": c,
				className: "shrink-0"
			})]
		})
	});
}
function _f({ icon: e, title: t, description: n, badge: r, selected: i = !1, disabled: a = !1, onClick: o, variant: s = "select", className: c }) {
	return /* @__PURE__ */ (0, X.jsxs)("button", {
		type: "button",
		disabled: a,
		role: s === "select" ? "radio" : void 0,
		"aria-checked": s === "select" ? i : void 0,
		tabIndex: s === "select" ? i ? 0 : -1 : void 0,
		onClick: o,
		className: Y("group flex w-full min-w-0 items-center gap-3 rounded-card bg-surface-2 px-4 py-3 text-left transition-[background-color,transform] duration-150 hover:bg-surface-3/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.99] active:bg-surface-3 dark:bg-surface-2 dark:hover:bg-surface-3/70 dark:active:bg-surface-3", s === "select" && i && "bg-accent-soft ring-[1.5px] ring-inset ring-accent-selected-ring dark:bg-surface-3", a && "cursor-not-allowed opacity-60 hover:bg-surface-2 active:scale-100 dark:hover:bg-surface-2", c),
		children: [
			/* @__PURE__ */ (0, X.jsx)("span", {
				className: "flex h-8 w-[52px] shrink-0 items-center justify-center",
				children: e
			}),
			/* @__PURE__ */ (0, X.jsxs)("span", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, X.jsx)("span", {
					className: "type-subheadline block truncate text-foreground font-semibold",
					children: t
				}), n ? /* @__PURE__ */ (0, X.jsx)("span", {
					className: "type-footnote mt-0.5 block truncate text-muted-foreground font-normal",
					children: n
				}) : null]
			}),
			/* @__PURE__ */ (0, X.jsxs)("span", {
				className: "flex shrink-0 items-center gap-2",
				children: [r ? /* @__PURE__ */ (0, X.jsx)("span", {
					className: "shrink-0",
					children: r
				}) : null, s === "select" ? /* @__PURE__ */ (0, X.jsx)(pf, { selected: i }) : /* @__PURE__ */ (0, X.jsx)(he, {
					className: "size-4 shrink-0 text-text-tertiary transition-colors group-hover:text-primary",
					"aria-hidden": "true"
				})]
			})
		]
	});
}
function vf({ children: e, className: t }) {
	return /* @__PURE__ */ (0, X.jsx)("span", {
		className: Y("flex h-7 w-[46px] shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-payment-chip,999px)] border border-hairline bg-white text-zinc-900", t),
		"aria-hidden": "true",
		children: e
	});
}
function yf({ option: e }) {
	return e.icon ? /* @__PURE__ */ (0, X.jsx)("span", {
		className: "flex h-9 w-[53px] shrink-0 items-center justify-center",
		"aria-hidden": "true",
		children: e.icon
	}) : e.iconSrc ? /* @__PURE__ */ (0, X.jsx)(vf, {
		className: "px-1.5 py-1",
		children: /* @__PURE__ */ (0, X.jsx)("img", {
			src: e.iconSrc,
			alt: "",
			className: "max-h-full max-w-full object-contain"
		})
	}) : e.badgeText ? /* @__PURE__ */ (0, X.jsx)("span", {
		className: "type-caption-2 flex size-8 shrink-0 items-center justify-center rounded-full text-white font-medium",
		style: { backgroundColor: e.badgeColor ?? "var(--primary)" },
		"aria-hidden": "true",
		children: e.badgeText
	}) : /* @__PURE__ */ (0, X.jsx)(vf, { children: /* @__PURE__ */ (0, X.jsx)(Le, { className: "size-4 text-foreground" }) });
}
function bf({ id: e, label: t, sheetTitle: n, placeholder: r = "Choose an option", value: i, options: a, onChange: o, error: s = !1, surface: c = "default", hint: l, hideLabel: u = !1, borderless: d = !1, describedBy: f, className: p }) {
	let [m, h] = (0, _.useState)(!1), g = a.find((e) => e.value === i), v = a.filter((e) => e.iconSrc), y = g ? [] : v.slice(0, 3), b = g ? 0 : Math.max(0, a.length - y.length);
	return /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsxs)("div", {
		className: Y("grid gap-2", p),
		children: [
			u ? null : /* @__PURE__ */ (0, X.jsx)("label", {
				htmlFor: e,
				className: "type-footnote font-semibold text-muted-foreground",
				children: t
			}),
			/* @__PURE__ */ (0, X.jsxs)("button", {
				id: e,
				type: "button",
				"aria-haspopup": "dialog",
				"aria-expanded": m,
				"aria-invalid": s || void 0,
				"aria-describedby": l ? `${e}-hint` : f,
				onClick: () => h(!0),
				className: Y("flex min-h-14 w-full items-center justify-between gap-3 pl-3 pr-4 py-3 text-left focus-visible:outline-none active:scale-[0.99]", !d && c !== "page" && "hover:border-hairline-strong", Cd({
					tone: d ? "flat" : c === "page" ? "page" : "surface",
					error: s,
					focusPseudo: "visible"
				}), "transition-[border-color,box-shadow,background-color,transform]"),
				children: [/* @__PURE__ */ (0, X.jsxs)("span", {
					className: "flex min-w-0 flex-1 items-center gap-3",
					children: [g ? /* @__PURE__ */ (0, X.jsx)(yf, { option: g }) : null, /* @__PURE__ */ (0, X.jsx)("span", {
						className: "truncate type-subheadline font-semibold text-foreground",
						children: g ? g.label : r
					})]
				}), /* @__PURE__ */ (0, X.jsxs)("span", {
					className: "flex shrink-0 items-center gap-2",
					children: [y.length > 0 ? /* @__PURE__ */ (0, X.jsxs)("span", {
						className: "flex items-center -space-x-1.5",
						"aria-hidden": "true",
						children: [y.map((e) => /* @__PURE__ */ (0, X.jsx)("span", {
							className: Y("flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-full border border-hairline bg-white p-1 ring-2 dark:border-white/15", c === "card" ? "ring-surface-1 dark:ring-surface-1" : "ring-surface-2 dark:ring-surface-2"),
							children: /* @__PURE__ */ (0, X.jsx)("img", {
								src: e.iconSrc,
								alt: "",
								className: "max-h-full max-w-full object-contain"
							})
						}, e.value)), b > 0 ? /* @__PURE__ */ (0, X.jsxs)("span", {
							className: Y("type-caption-2 inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface-1 font-semibold text-muted-foreground ring-2 dark:border-white/15 dark:bg-surface-3", c === "card" ? "ring-surface-1 dark:ring-surface-1" : "ring-surface-2 dark:ring-surface-2"),
							children: ["+", b]
						}) : null]
					}) : null, /* @__PURE__ */ (0, X.jsx)(he, {
						className: "size-4 text-text-tertiary",
						"aria-hidden": "true"
					})]
				})]
			}),
			l ? /* @__PURE__ */ (0, X.jsx)("p", {
				id: `${e}-hint`,
				role: s ? "alert" : void 0,
				className: Y("px-1 type-caption-1 font-normal", s ? "text-danger" : "text-muted-foreground"),
				children: l
			}) : null
		]
	}), /* @__PURE__ */ (0, X.jsx)(Qd, {
		open: m,
		title: n ?? t,
		onClose: () => h(!1),
		children: /* @__PURE__ */ (0, X.jsx)(ff, {
			label: n ?? t,
			children: a.map((e) => /* @__PURE__ */ (0, X.jsx)(_f, {
				icon: /* @__PURE__ */ (0, X.jsx)(yf, { option: e }),
				title: e.label,
				description: e.subtitle,
				variant: "select",
				selected: e.value === i,
				onClick: () => {
					o(e.value), h(!1);
				}
			}, e.value))
		})
	})] });
}
var xf = (0, _.createContext)("card");
function Sf({ children: e, variant: t = "card", className: n, collapsible: r = !1, collapsedLabel: i, defaultExpanded: a = !1 }) {
	let [o, s] = (0, _.useState)(a), c = (0, _.useId)(), l = /* @__PURE__ */ (0, X.jsx)("dl", {
		className: Y(t === "receipt" ? "grid rounded-card bg-surface-2 px-4 py-3" : t === "bare" ? "grid" : "rounded-card bg-surface-2 px-4 py-2", !r && n),
		children: e
	});
	return /* @__PURE__ */ (0, X.jsx)(xf.Provider, {
		value: t,
		children: r ? /* @__PURE__ */ (0, X.jsxs)("div", {
			className: Y("grid gap-1.5", n),
			children: [o ? /* @__PURE__ */ (0, X.jsx)("div", {
				id: c,
				children: l
			}) : null, /* @__PURE__ */ (0, X.jsxs)("button", {
				type: "button",
				"aria-expanded": o,
				"aria-controls": c,
				onClick: () => s((e) => !e),
				className: "flex w-full items-center justify-between gap-3 rounded px-1 py-1 text-left type-footnote text-muted-foreground tabular-nums transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
				children: [/* @__PURE__ */ (0, X.jsx)("span", {
					className: "flex min-w-0 flex-1 items-center gap-3",
					children: i
				}), /* @__PURE__ */ (0, X.jsx)(z, {
					className: Y("size-4 shrink-0 transition-transform duration-150", !o && "rotate-180"),
					"aria-hidden": "true"
				})]
			})]
		}) : l
	});
}
function $({ label: e, value: t, detail: n, emphasis: r = !1, positive: i = !1, valueClassName: a, className: o }) {
	let s = (0, _.useContext)(xf) !== "card";
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		className: Y("flex items-center justify-between gap-4", s ? r ? "mt-[10px] border-t border-hairline pt-[10px] first:mt-0 first:border-t-0 dark:border-hairline" : "mt-2 first:mt-0" : r ? "mt-1 border-t border-hairline pb-2 pt-3 first:mt-0 first:border-t-0" : "py-2", o),
		children: [/* @__PURE__ */ (0, X.jsxs)("dt", {
			className: Y("min-w-0", r ? "type-subheadline text-foreground font-semibold" : "type-footnote text-muted-foreground font-normal"),
			children: [e, n ? /* @__PURE__ */ (0, X.jsx)("span", {
				className: "type-caption-1 mt-0.5 block text-muted-foreground font-normal",
				children: n
			}) : null]
		}), /* @__PURE__ */ (0, X.jsx)("dd", {
			className: Y("shrink-0 text-right tabular-nums", i ? "font-semibold text-[var(--fee-free,var(--success))]" : "text-foreground", "type-subheadline font-semibold", a),
			children: t
		})]
	});
}
var Cf = {
	success: {
		Icon: ue,
		badge: "bg-success-solid text-white"
	},
	warning: {
		Icon: ye,
		badge: "bg-warning-solid text-white"
	},
	error: {
		Icon: lt,
		badge: "bg-danger-solid text-white"
	}
};
function wf({ title: e, description: t, tone: n = "success", className: r, ...i }) {
	let { Icon: a, badge: o } = Cf[n];
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		role: n === "error" ? "alert" : "status",
		"aria-live": n === "error" ? "assertive" : "polite",
		className: Y("flex items-center gap-3 rounded-card bg-surface-2 px-4 py-3 shadow-[var(--toast-shadow,0_16px_48px_rgba(0,0,0,0.55))] animate-in fade-in slide-in-from-top-2 duration-200 motion-reduce:animate-none", r),
		...i,
		children: [/* @__PURE__ */ (0, X.jsx)("span", {
			className: Y("flex size-8 shrink-0 items-center justify-center rounded-full", o),
			children: /* @__PURE__ */ (0, X.jsx)(a, {
				className: "size-4",
				strokeWidth: 2.5,
				"aria-hidden": "true"
			})
		}), /* @__PURE__ */ (0, X.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, X.jsx)("p", {
				className: "type-callout text-foreground font-medium",
				children: e
			}), t ? /* @__PURE__ */ (0, X.jsx)("p", {
				className: "type-footnote mt-0.5 text-muted-foreground font-normal",
				children: t
			}) : null]
		})]
	});
}
var Tf = {
	success: {
		Icon: ue,
		badge: "bg-success-solid text-white"
	},
	warning: {
		Icon: ye,
		badge: "bg-warning-solid text-white"
	},
	error: {
		Icon: lt,
		badge: "bg-danger-solid text-white"
	},
	neutral: {
		Icon: ye,
		badge: "bg-neutral-solid text-white"
	}
};
function Ef({ title: e = "Redirecting to your bank", description: t = "Confirm your deposit there — we'll bring you right back.", className: n }) {
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		className: Y("grid place-items-center gap-3 py-2 text-center", n),
		role: "status",
		children: [/* @__PURE__ */ (0, X.jsx)("span", {
			"aria-hidden": "true",
			className: "size-10 rounded-full border-2 border-hairline-strong border-t-primary motion-safe:animate-spin motion-reduce:animate-none"
		}), /* @__PURE__ */ (0, X.jsxs)("div", {
			className: "grid justify-items-center gap-1",
			children: [/* @__PURE__ */ (0, X.jsx)("h2", {
				className: "type-title-3 font-semibold",
				children: e
			}), t ? /* @__PURE__ */ (0, X.jsx)("p", {
				className: "type-subheadline max-w-[32ch] text-balance text-muted-foreground font-normal",
				children: t
			}) : null]
		})]
	});
}
function Df({ tone: e, icon: t, className: n }) {
	let { Icon: r, badge: i } = {
		success: {
			Icon: ue,
			badge: "bg-success-solid"
		},
		warning: {
			Icon: ye,
			badge: "bg-warning-solid"
		},
		error: {
			Icon: lt,
			badge: "bg-danger-solid"
		},
		neutral: {
			Icon: ye,
			badge: "bg-neutral-solid"
		}
	}[e], a = t ?? r;
	return /* @__PURE__ */ (0, X.jsx)("span", {
		"aria-hidden": "true",
		className: Y("flex size-6 shrink-0 items-center justify-center rounded-full text-white", i, n),
		children: /* @__PURE__ */ (0, X.jsx)(a, {
			className: "size-3.5",
			strokeWidth: 2.5
		})
	});
}
function Of({ count: e, totalLabel: t, onClick: n }) {
	return /* @__PURE__ */ (0, X.jsxs)("button", {
		type: "button",
		onClick: n,
		className: "flex w-full min-w-0 items-center justify-between gap-2 rounded-card bg-surface-2 px-3 py-2.5 text-left transition-[transform,background-color] duration-150 hover:bg-surface-3/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.99] active:bg-surface-3 dark:hover:bg-surface-3/70 dark:active:bg-surface-3",
		children: [/* @__PURE__ */ (0, X.jsxs)("span", {
			className: "flex min-w-0 items-center gap-2",
			children: [/* @__PURE__ */ (0, X.jsx)(Df, { tone: "warning" }), /* @__PURE__ */ (0, X.jsxs)("span", {
				className: "min-w-0 truncate type-caption-1 text-muted-foreground tabular-nums",
				children: [
					/* @__PURE__ */ (0, X.jsx)("span", {
						className: "font-semibold text-foreground",
						children: e === 1 ? "1 pending withdrawal" : `${e} pending withdrawals`
					}),
					" · ",
					t
				]
			})]
		}), /* @__PURE__ */ (0, X.jsxs)("span", {
			className: "inline-flex shrink-0 items-center gap-1 type-footnote font-semibold text-primary",
			children: [/* @__PURE__ */ (0, X.jsx)("span", { children: "View" }), /* @__PURE__ */ (0, X.jsx)(he, {
				className: "size-3.5",
				"aria-hidden": "true"
			})]
		})]
	});
}
function kf({ tone: e, icon: t, compact: n = !1 }) {
	let { Icon: r, badge: i } = Tf[e], a = t ?? r;
	return /* @__PURE__ */ (0, X.jsx)("span", {
		className: Y("flex shrink-0 items-center justify-center rounded-full", n ? "size-10" : "size-12", i),
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, X.jsx)(a, {
			className: n ? "size-5" : "size-6",
			strokeWidth: 2.5
		})
	});
}
function Af({ title: e, children: t, icon: n, tone: r = "info", className: i }) {
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		role: r === "danger" ? "alert" : "note",
		className: Y("flex gap-3 rounded-card p-4", (r === "info" || r === "neutral") && "bg-status-info-surface", r === "warning" && "bg-warning-surface", r === "danger" && "bg-danger-surface", i),
		children: [/* @__PURE__ */ (0, X.jsx)("span", {
			className: Y("mt-0.5 shrink-0", r === "warning" ? "text-warning" : r === "danger" ? "text-danger" : "text-status-info"),
			children: n ?? /* @__PURE__ */ (0, X.jsx)(Fe, {
				className: "size-5",
				"aria-hidden": "true"
			})
		}), /* @__PURE__ */ (0, X.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, X.jsx)("p", {
				className: "type-callout text-foreground font-medium",
				children: e
			}), t ? /* @__PURE__ */ (0, X.jsx)("div", {
				className: "type-footnote mt-0.5 text-muted-foreground font-normal",
				children: t
			}) : null]
		})]
	});
}
function jf({ icon: e, title: t, description: n, detail: r, action: i, onAction: a, actionVariant: o = "primary", className: s }) {
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		className: Y("relative grid place-items-center px-5 py-6 text-center", s),
		children: [
			/* @__PURE__ */ (0, X.jsx)("span", {
				className: "relative z-[1] mb-3 flex items-center justify-center",
				"aria-hidden": "true",
				children: e
			}),
			/* @__PURE__ */ (0, X.jsx)("p", {
				className: "type-title-3 relative z-[1] font-semibold",
				children: t
			}),
			/* @__PURE__ */ (0, X.jsx)("p", {
				className: "type-footnote relative z-[1] mt-1 max-w-[30ch] text-pretty text-muted-foreground font-normal",
				children: n
			}),
			r ? /* @__PURE__ */ (0, X.jsx)("p", {
				className: "type-caption-1 relative z-[1] mt-1 text-text-tertiary font-normal",
				children: r
			}) : null,
			i && a ? /* @__PURE__ */ (0, X.jsx)(ef, {
				variant: o,
				size: "md",
				fullWidth: !0,
				className: "relative z-[1] mt-5 w-full justify-self-stretch",
				onClick: a,
				children: i
			}) : null
		]
	});
}
function Mf({ rows: e = 3, className: t }) {
	return /* @__PURE__ */ (0, X.jsx)("div", {
		className: Y("grid gap-3", t),
		"aria-hidden": "true",
		children: Array.from({ length: e }).map((e, t) => /* @__PURE__ */ (0, X.jsx)("div", { className: "h-[60px] animate-pulse rounded-card bg-surface-2 motion-reduce:animate-none" }, t))
	});
}
function Nf({ methodName: e, label: t, className: n }) {
	let r = t ?? (e ? `Encrypted & secure ${e} transaction` : "Encrypted & secure transaction");
	return /* @__PURE__ */ (0, X.jsxs)("p", {
		className: Y("flex items-center justify-center gap-1.5 type-caption-1 text-muted-foreground", n),
		children: [/* @__PURE__ */ (0, X.jsx)(Ve, {
			className: "size-3.5 shrink-0",
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, X.jsx)("span", { children: r })]
	});
}
function Pf({ label: e = "Balance", value: t, visible: n = !0, onToggleVisible: r, className: i }) {
	let a = `${e}: ${n ? t : "••••"}`;
	return r ? /* @__PURE__ */ (0, X.jsxs)("button", {
		type: "button",
		onClick: r,
		"aria-label": n ? `${e}: ${t}. Hide balance` : `${e} hidden. Show balance`,
		"aria-pressed": !n,
		className: Y("relative inline-flex h-4 items-center gap-1 rounded px-1.5 transition-colors hover:bg-surface-2 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring after:absolute after:-inset-x-1.5 after:-inset-y-2 after:content-['']", i),
		children: [/* @__PURE__ */ (0, X.jsx)("span", { children: a }), n ? /* @__PURE__ */ (0, X.jsx)(De, {
			className: "size-3 shrink-0 opacity-60",
			"aria-hidden": "true"
		}) : /* @__PURE__ */ (0, X.jsx)(Te, {
			className: "size-3 shrink-0 opacity-60",
			"aria-hidden": "true"
		})]
	}) : /* @__PURE__ */ (0, X.jsx)("span", {
		className: i,
		children: a
	});
}
function Ff({ label: e, className: t }) {
	return /* @__PURE__ */ (0, X.jsxs)("span", {
		className: Y("inline-flex shrink-0 items-center gap-1 rounded-full bg-white/85 py-0.5 pl-1.5 pr-0.5 type-caption-2 font-semibold text-foreground shadow-[var(--shadow-soft)] backdrop-blur-xs tabular-nums dark:bg-white/12 dark:shadow-none", t),
		children: [/* @__PURE__ */ (0, X.jsx)("span", { children: e }), /* @__PURE__ */ (0, X.jsx)("span", {
			"aria-hidden": "true",
			className: "inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-success-solid text-white",
			children: /* @__PURE__ */ (0, X.jsx)(je, { className: "size-2.5 stroke-[2.25]" })
		})]
	});
}
function If({ tone: e = "active", icon: t = "gift", size: n = "lg", className: r }) {
	let i = t === "plus" ? Ge : t === "sparkles" ? $e : t === "lock" ? Ve : t === "zap" ? dt : je;
	return /* @__PURE__ */ (0, X.jsx)("span", {
		"aria-hidden": "true",
		className: Y("inline-flex shrink-0 items-center justify-center rounded-full bg-surface-1", n === "lg" ? "size-11 p-[3px]" : n === "md" ? "size-9 p-[2.5px]" : "size-6 p-[2.5px]", e === "active" && "shadow-[0_1px_2px_0_rgb(13_13_20/0.05),0_2px_6px_-1px_rgb(13_13_20/0.07)]", r),
		children: /* @__PURE__ */ (0, X.jsx)("span", {
			className: Y("flex size-full items-center justify-center rounded-full", e === "active" ? "bg-success-solid text-white" : "bg-well-strong text-muted-foreground"),
			children: /* @__PURE__ */ (0, X.jsx)(i, {
				className: n === "lg" ? "size-5" : n === "md" ? "size-[17px]" : "size-3.5",
				strokeWidth: 2.25
			})
		})
	});
}
function Lf({ tone: e = "default", label: t, className: n }) {
	let r = t ?? (e === "info" ? "2 saved cards" : "Bonus unavailable");
	return /* @__PURE__ */ (0, X.jsx)("span", {
		className: Y("inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-2 py-[3px] type-caption-2 font-medium tabular-nums", e === "default" && "bg-surface-3 text-muted-foreground", e === "info" && "bg-bonus-badge-bg text-primary-text", n),
		children: r
	});
}
function Rf({ items: e, className: t }) {
	return /* @__PURE__ */ (0, X.jsx)("div", {
		className: Y("rounded-card bg-surface-2 px-4", t),
		children: e.map((e, t) => /* @__PURE__ */ (0, X.jsxs)("div", {
			className: Y("flex items-start justify-between gap-4 py-3", t > 0 && "border-t border-hairline"),
			children: [/* @__PURE__ */ (0, X.jsxs)("div", {
				className: "grid min-w-0 gap-0.5",
				children: [/* @__PURE__ */ (0, X.jsx)("p", {
					className: "type-subheadline text-foreground font-semibold",
					children: e.label
				}), /* @__PURE__ */ (0, X.jsx)("p", {
					className: "type-caption-1 text-muted-foreground font-normal",
					children: e.resetNote
				})]
			}), /* @__PURE__ */ (0, X.jsxs)("div", {
				className: "shrink-0 text-right",
				children: [/* @__PURE__ */ (0, X.jsxs)("p", {
					className: Y("type-subheadline font-semibold tabular-nums", e.empty ? "text-warning" : "text-foreground"),
					children: [e.remaining, " left"]
				}), /* @__PURE__ */ (0, X.jsxs)("p", {
					className: "mt-0.5 type-caption-1 text-muted-foreground font-normal tabular-nums",
					children: ["of ", e.limit]
				})]
			})]
		}, e.label))
	});
}
function zf({ title: e, hint: t, onClick: n, className: r }) {
	return /* @__PURE__ */ (0, X.jsxs)("button", {
		type: "button",
		onClick: n,
		className: Y("flex w-full items-center gap-3 rounded-card bg-surface-1 px-4 py-3 text-left transition-[background-color,transform] duration-150 hover:bg-surface-3/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.99] active:bg-surface-3", r),
		children: [/* @__PURE__ */ (0, X.jsx)("span", {
			className: "flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-3",
			"aria-hidden": "true",
			children: /* @__PURE__ */ (0, X.jsx)(Ge, {
				className: "size-6 text-foreground",
				"aria-hidden": "true"
			})
		}), /* @__PURE__ */ (0, X.jsxs)("span", {
			className: "min-w-0 flex-1",
			children: [/* @__PURE__ */ (0, X.jsx)("span", {
				className: "type-subheadline block text-foreground font-semibold",
				children: e
			}), t ? /* @__PURE__ */ (0, X.jsx)("span", {
				className: "type-footnote mt-0.5 block text-muted-foreground font-normal",
				children: t
			}) : null]
		})]
	});
}
function Bf({ plLicensed: e = !0, onResponsiblePlay: t, surface: n = "canvas", className: r }) {
	return /* @__PURE__ */ (0, X.jsxs)("footer", {
		"aria-label": "Regulatory and responsible play information",
		className: Y("type-caption-1 relative z-10 flex shrink-0 items-center justify-between gap-3 px-5 py-3 text-muted-foreground font-normal", n === "sheet" ? "bg-surface-1" : "bg-background", r),
		children: [/* @__PURE__ */ (0, X.jsxs)("span", {
			className: "inline-flex items-center gap-2.5",
			children: [/* @__PURE__ */ (0, X.jsx)("span", {
				className: "inline-flex h-6 items-center justify-center rounded-badge bg-surface-2 px-1.5 type-caption-2 font-semibold text-muted-foreground dark:bg-surface-3/80",
				children: "18+"
			}), t ? /* @__PURE__ */ (0, X.jsxs)("button", {
				type: "button",
				onClick: t,
				className: "inline-flex items-center gap-0.5 rounded font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
				children: [/* @__PURE__ */ (0, X.jsx)("span", { children: "Play limits" }), /* @__PURE__ */ (0, X.jsx)(he, {
					className: "size-3.5 shrink-0 opacity-75",
					"aria-hidden": "true"
				})]
			}) : /* @__PURE__ */ (0, X.jsxs)("span", {
				className: "inline-flex items-center gap-0.5 font-medium text-muted-foreground",
				children: [/* @__PURE__ */ (0, X.jsx)("span", { children: "Play limits" }), /* @__PURE__ */ (0, X.jsx)(he, {
					className: "size-3.5 shrink-0 opacity-75",
					"aria-hidden": "true"
				})]
			})]
		}), /* @__PURE__ */ (0, X.jsxs)("span", {
			className: "inline-flex items-center gap-1.5 text-muted-foreground",
			children: [/* @__PURE__ */ (0, X.jsx)(Ve, {
				className: "size-3.5 shrink-0 text-text-tertiary",
				"aria-hidden": "true"
			}), /* @__PURE__ */ (0, X.jsx)("span", { children: "PCI-DSS Secured" })]
		})]
	});
}
// src/components/cashier-ds/payment-icons.tsx
function Vf({ className: e }) {
	return /* @__PURE__ */ (0, X.jsxs)("span", {
		className: Y("inline-flex shrink-0 items-center justify-center gap-[2.5px]", e),
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, X.jsx)("svg", {
			viewBox: "0 8 24 8",
			className: "h-[6px] w-auto shrink-0 text-[#1434CB]",
			fill: "currentColor",
			xmlns: "http://www.w3.org/2000/svg",
			children: /* @__PURE__ */ (0, X.jsx)("path", { d: "M9.112 8.262L5.97 15.758H3.92L2.374 9.775c-.094-.368-.175-.503-.461-.658C1.447 8.864.677 8.627 0 8.479l.046-.217h3.3a.904.904 0 01.894.764l.817 4.338 2.018-5.102zm8.033 5.049c.008-1.979-2.736-2.088-2.717-2.972.006-.269.262-.555.822-.628a3.66 3.66 0 011.913.336l.34-1.59a5.207 5.207 0 00-1.814-.333c-1.917 0-3.266 1.02-3.278 2.479-.012 1.079.963 1.68 1.698 2.04.756.367 1.01.603 1.006.931-.005.504-.602.725-1.16.734-.975.015-1.54-.263-1.992-.473l-.351 1.642c.453.208 1.289.39 2.156.398 2.037 0 3.37-1.006 3.377-2.564m5.061 2.447H24l-1.565-7.496h-1.656a.883.883 0 00-.826.55l-2.909 6.946h2.036l.405-1.12h2.488zm-2.163-2.656l1.02-2.815.588 2.815zm-8.16-4.84l-1.603 7.496H8.34l1.605-7.496z" })
		}), /* @__PURE__ */ (0, X.jsxs)("svg", {
			viewBox: "0 0 20.7 12.4",
			className: "h-[9.5px] w-auto shrink-0",
			fill: "none",
			xmlns: "http://www.w3.org/2000/svg",
			children: [
				/* @__PURE__ */ (0, X.jsx)("circle", {
					cx: "6.2",
					cy: "6.2",
					r: "6.2",
					fill: "#EB001B"
				}),
				/* @__PURE__ */ (0, X.jsx)("circle", {
					cx: "14.5",
					cy: "6.2",
					r: "6.2",
					fill: "#F79E1B"
				}),
				/* @__PURE__ */ (0, X.jsx)("path", {
					d: "M10.35 1.594 A6.2 6.2 0 0 1 10.35 10.806 A6.2 6.2 0 0 1 10.35 1.594 Z",
					fill: "#FF5F00"
				})
			]
		})]
	});
}
function Hf({ className: e, style: t, ...n }) {
	let r = `${(0, _.useId)()}-blik-dot`;
	return /* @__PURE__ */ (0, X.jsxs)("svg", {
		viewBox: "19 13 63 34",
		className: Y("shrink-0", e),
		style: t,
		fill: "none",
		"aria-hidden": "true",
		...n,
		children: [
			/* @__PURE__ */ (0, X.jsx)("defs", { children: /* @__PURE__ */ (0, X.jsxs)("radialGradient", {
				id: r,
				cx: "0",
				cy: "0",
				r: "1",
				gradientTransform: "translate(34.5 17.78) scale(11.8729)",
				gradientUnits: "userSpaceOnUse",
				children: [
					/* @__PURE__ */ (0, X.jsx)("stop", { stopColor: "red" }),
					/* @__PURE__ */ (0, X.jsx)("stop", {
						offset: ".49",
						stopColor: "#E83E49"
					}),
					/* @__PURE__ */ (0, X.jsx)("stop", {
						offset: "1",
						stopColor: "#F0F"
					})
				]
			}) }),
			/* @__PURE__ */ (0, X.jsx)("path", {
				fill: "currentColor",
				d: "M42.84 16h4.92v27.79h-4.92zm9.2 9.4h4.9v18.4h-4.9zm27.13 18.4-7.49-9.73 6.84-8.66h-5.87l-6.63 8.45V16H61v27.79h5.02v-9.52l6.63 9.52zM30.22 25.2c-1.6 0-3.1.43-4.49 1.07V16h-4.92v18.6c0 5.23 4.17 9.4 9.4 9.4a9.35 9.35 0 0 0 9.41-9.4c0-5.23-4.27-9.4-9.4-9.4m0 13.9a4.5 4.5 0 0 1 0-8.98 4.5 4.5 0 0 1 4.49 4.49 4.6 4.6 0 0 1-4.5 4.48"
			}),
			/* @__PURE__ */ (0, X.jsx)("path", {
				fill: `url(#${r})`,
				d: "M37.45 25.19a3.59 3.59 0 1 0 0-7.18 3.59 3.59 0 0 0 0 7.18"
			})
		]
	});
}
function Uf({ className: e, style: t, ...n }) {
	return /* @__PURE__ */ (0, X.jsxs)("svg", {
		viewBox: "15 15 70 34",
		className: Y("shrink-0", e),
		style: t,
		fill: "none",
		"aria-hidden": "true",
		...n,
		children: [
			/* @__PURE__ */ (0, X.jsx)("path", {
				fill: "currentColor",
				d: "M29.47 21.61A5 5 0 0 0 30.64 18a5 5 0 0 0-4.53 5.2 4.2 4.2 0 0 0 3.36-1.59"
			}),
			/* @__PURE__ */ (0, X.jsx)("path", {
				fill: "currentColor",
				d: "M30.62 23.44c-1.85-.1-3.43 1.06-4.31 1.06-.89 0-2.25-1-3.71-.97a5.5 5.5 0 0 0-4.65 2.82c-2 3.43-.53 8.53 1.4 11.33.95 1.38 2.08 2.9 3.58 2.85 1.41-.06 1.96-.91 3.68-.91s2.21.9 3.7.88c1.56-.03 2.53-1.38 3.47-2.77 1.08-1.58 1.52-3.1 1.55-3.18-.03-.03-3-1.17-3.02-4.57-.03-2.85 2.33-4.21 2.44-4.3a5.3 5.3 0 0 0-4.13-2.24"
			}),
			/* @__PURE__ */ (0, X.jsx)("path", {
				fill: "currentColor",
				d: "M46.77 19.58c4.03 0 6.84 2.78 6.84 6.83s-2.87 6.85-6.94 6.85H42.2v7.1h-3.23V19.58zm-4.56 10.97h3.7c2.8 0 4.4-1.5 4.4-4.13s-1.6-4.12-4.39-4.12h-3.71z"
			}),
			/* @__PURE__ */ (0, X.jsx)("path", {
				fill: "currentColor",
				d: "M54.45 36.05c0-2.65 2.03-4.27 5.63-4.47l4.14-.25v-1.17c0-1.68-1.13-2.69-3.03-2.69-1.8 0-2.93.87-3.2 2.22h-2.94c.18-2.74 2.51-4.75 6.25-4.75 3.67 0 6.02 1.94 6.02 4.98v10.44h-2.98v-2.5h-.07a5.4 5.4 0 0 1-4.78 2.76c-2.97 0-5.04-1.85-5.04-4.57m9.77-1.36v-1.2l-3.72.23c-1.86.13-2.91.95-2.91 2.25 0 1.32 1.1 2.18 2.76 2.18 2.18 0 3.87-1.46 3.87-3.46"
			}),
			/* @__PURE__ */ (0, X.jsx)("path", {
				fill: "currentColor",
				d: "M70.13 45.93V43.4c.23.06.75.06 1.01.06 1.44 0 2.22-.6 2.7-2.16l.27-.94-5.47-15.16H72l3.83 12.33h.06l3.83-12.33H83l-5.67 15.94c-1.3 3.67-2.8 4.85-5.93 4.85-.26 0-1.04-.03-1.27-.07"
			})
		]
	});
}
function Wf({ className: e, style: t, ...n }) {
	return /* @__PURE__ */ (0, X.jsxs)("svg", {
		viewBox: "13 17 75 33",
		className: Y("shrink-0", e),
		style: t,
		fill: "none",
		"aria-hidden": "true",
		...n,
		children: [
			/* @__PURE__ */ (0, X.jsx)("path", {
				fill: "currentColor",
				d: "M47.63 40.87H45V20.5h6.94a6.3 6.3 0 0 1 5.9 3.7q.48 1.14.47 2.36 0 2.6-1.88 4.32a6.3 6.3 0 0 1-4.49 1.73h-4.32zm0-17.87v7.1H52a3.5 3.5 0 0 0 2.59-1.04 3.44 3.44 0 0 0 0-4.97 3.4 3.4 0 0 0-2.6-1.08z"
			}),
			/* @__PURE__ */ (0, X.jsx)("path", {
				fill: "currentColor",
				d: "M65.17 26.46q2.91 0 4.59 1.56a5.5 5.5 0 0 1 1.68 4.26v8.6h-2.5v-1.94h-.11a5 5 0 0 1-4.33 2.38 5.6 5.6 0 0 1-3.86-1.36 4.4 4.4 0 0 1-1.55-3.41q0-2.18 1.63-3.44a7 7 0 0 1 4.37-1.28q2.34 0 3.84.86v-.6q0-1.37-1.08-2.32a3.7 3.7 0 0 0-2.54-.96q-2.2 0-3.47 1.86l-2.3-1.45q1.9-2.76 5.63-2.76M61.8 36.6q0 1.02.87 1.7c.58.46 1.3.7 2.04.69q1.65 0 2.94-1.23a4 4 0 0 0 1.3-2.88 5.4 5.4 0 0 0-3.41-.97q-1.6 0-2.66.76-1.1.8-1.08 1.93"
			}),
			/* @__PURE__ */ (0, X.jsx)("path", {
				fill: "currentColor",
				d: "M85.68 26.91 76.95 47h-2.7l3.25-7.03-5.76-13.06h2.85l4.15 10.02h.05l4.04-10.02z"
			}),
			/* @__PURE__ */ (0, X.jsx)("path", {
				fill: "#4285F4",
				d: "M37.2 30.95q0-1.28-.21-2.45H26V33h6.32a5.4 5.4 0 0 1-2.35 3.63v2.92h3.77c2.2-2.04 3.46-5.04 3.46-8.6"
			}),
			/* @__PURE__ */ (0, X.jsx)("path", {
				fill: "#34A853",
				d: "M29.98 36.63a7 7 0 0 1-3.97 1.12 7 7 0 0 1-6.57-4.83h-3.88v3.02a11.7 11.7 0 0 0 10.45 6.43c3.16 0 5.8-1.04 7.74-2.82z"
			}),
			/* @__PURE__ */ (0, X.jsx)("path", {
				fill: "#FABB05",
				d: "M19.08 30.69q0-1.17.36-2.24v-3.01h-3.88a11.6 11.6 0 0 0 0 10.5l3.88-3.02a7 7 0 0 1-.36-2.23"
			}),
			/* @__PURE__ */ (0, X.jsx)("path", {
				fill: "#E94235",
				d: "M26 23.63a6.4 6.4 0 0 1 4.5 1.75l3.33-3.33A11.2 11.2 0 0 0 26 19a11.7 11.7 0 0 0-10.45 6.44l3.88 3.01A7 7 0 0 1 26 23.63"
			})
		]
	});
}
function Gf({ className: e, style: t, ...n }) {
	return /* @__PURE__ */ (0, X.jsx)("svg", {
		viewBox: "20 18 63 24",
		className: Y("shrink-0 text-[#1434CB]", e),
		style: t,
		fill: "none",
		"aria-hidden": "true",
		...n,
		children: /* @__PURE__ */ (0, X.jsx)("path", {
			fill: "currentColor",
			d: "M48.44 20.43 44.2 39.55h-5.12l4.24-19.12zm21.54 12.35 2.7-7.17 1.55 7.17zm5.71 6.77h4.73l-4.13-19.12h-4.37a2.3 2.3 0 0 0-2.18 1.4l-7.68 17.72h5.38l1.06-2.86h6.57zm-13.36-6.24c.02-5.05-7.22-5.33-7.17-7.58.02-.69.69-1.42 2.17-1.6.73-.1 2.75-.17 5.04.85l.9-4.06a14 14 0 0 0-4.78-.84c-5.06 0-8.62 2.6-8.65 6.33-.03 2.75 2.54 4.29 4.48 5.2 2 .94 2.66 1.54 2.65 2.38-.01 1.29-1.59 1.85-3.06 1.87-2.57.04-4.06-.67-5.25-1.21l-.93 4.2c1.2.53 3.4 1 5.69 1.02 5.38 0 8.9-2.57 8.91-6.56m-21.2-12.88-8.29 19.12h-5.41l-4.08-15.28c-.25-.94-.46-1.29-1.22-1.69a22 22 0 0 0-5.06-1.63l.12-.57h8.71a2.35 2.35 0 0 1 2.36 1.95l2.16 11.1 5.32-13.05z"
		})
	});
}
function Kf({ className: e, style: t, ...n }) {
	return /* @__PURE__ */ (0, X.jsxs)("svg", {
		viewBox: "19 10 63 40",
		className: Y("shrink-0", e),
		style: t,
		fill: "none",
		"aria-hidden": "true",
		...n,
		children: [
			/* @__PURE__ */ (0, X.jsx)("path", {
				fill: "#EB001B",
				d: "M50.34 43.7A17.6 17.6 0 0 1 38.79 48 17.9 17.9 0 0 1 21 30c0-9.94 7.97-18 17.8-18 4.4 0 8.43 1.62 11.54 4.3a17.6 17.6 0 0 1 24.16 1.02A18 18 0 0 1 79.67 30c0 9.94-7.97 18-17.8 18a17.6 17.6 0 0 1-11.53-4.3"
			}),
			/* @__PURE__ */ (0, X.jsx)("path", {
				fill: "#F79E1B",
				d: "M50.34 43.7A18 18 0 0 0 56.59 30c0-5.49-2.43-10.4-6.25-13.7a17.6 17.6 0 0 1 24.16 1.02A18 18 0 0 1 79.67 30c0 9.94-7.97 18-17.8 18a17.6 17.6 0 0 1-11.53-4.3"
			}),
			/* @__PURE__ */ (0, X.jsx)("path", {
				fill: "#FF5F00",
				d: "M50.34 43.7A18 18 0 0 0 56.59 30c0-5.49-2.43-10.4-6.25-13.7A18 18 0 0 0 44.08 30c0 5.49 2.43 10.4 6.26 13.7"
			})
		]
	});
}
function qf({ className: e, style: t, ...n }) {
	return /* @__PURE__ */ (0, X.jsxs)("svg", {
		viewBox: "12 16 79 29",
		className: Y("shrink-0", e),
		style: t,
		fill: "none",
		"aria-hidden": "true",
		...n,
		children: [
			/* @__PURE__ */ (0, X.jsx)("path", {
				fill: "#D13239",
				d: "M29.1 31.8H35l-.2 1.3-5 4.8H34l-.2 1.5h-6.1l.3-1.5 4.8-4.6H29zm-6.5-2.3c-.1-.1-.3-.2-.5-.3s-.5-.1-.7-.2c-.3 0-.5-.1-.8-.1h-4.8L14 39.4h1.6l.6-3.9h3.1s1.2 0 2.1-.4 1.1-1.5 1.1-1.5.1-.4.2-.9.2-1.1.2-1.5v-.5c0-.3-.1-.6-.2-.9.1-.1 0-.2-.1-.3m-1.3 1.9s-.1.9-.3 1.8c-.1.4-.4.6-.7.7-.5.1-1.2.1-1.2.1h-2.6l.6-3.5h3.7c.2 0 .4.1.5.2s.1.2.1.3c-.1.2-.1.3-.1.4m21.8-2.5h1.5l-1.7 10.5h-1.6zm8.3 2.9h1.5l.5 5.3 2.3-5.3h1.8l.5 5.3 2.3-5.3H62l-3.3 7.5h-1.8l-.5-5.3-2.4 5.4h-1.8z"
			}),
			/* @__PURE__ */ (0, X.jsx)("path", {
				fill: "#D13239",
				d: "M40.2 31.9c-.4-.1-1.2-.2-1.8-.2s-.9 0-1.1.1c0 0-1.1.2-1.7.9-.6.8-.8 2.5-.8 2.5s-.4 1.9-.3 2.5.3 1.2 1 1.5c.4.2.9.2 1.3.3 0 0 1.3.1 2.2-.1a3 3 0 0 0 1.9-1.5c.1-.2.2-.4.2-.6l.1-.4h-1.6s-.1 1.1-1 1.2-1.4-.1-1.6-.1-1.1 0-1-.8c0-.9.1-1.1.1-1.1h5.1l.2-1.2c.3-1.5.1-2.6-1.2-3m-.3 2.8h-3.5l.1-.5s.1-.4.4-.6c.2-.2.5-.2.8-.2s1.1-.1 1.7 0c.2 0 .4.2.5.3.1.3 0 1 0 1m9.9-2.8c-.4-.1-1.2-.2-1.8-.2s-.9 0-1.1.1c0 0-1.1.2-1.7.9-.6.8-.8 2.5-.8 2.5s-.4 1.9-.3 2.5.3 1.2 1 1.5c.4.2.9.2 1.3.3 0 0 1.3.1 2.2-.1a3 3 0 0 0 1.9-1.5c.1-.2.2-.4.2-.6l.1-.4h-1.6s-.1 1.1-1 1.2c-.5.1-1 .1-1.5.1-.2 0-1.1 0-1-.8 0-.9.1-1.1.1-1.1h5.1l.2-1.2c.2-1.7 0-2.8-1.3-3.2m-.4 2.8H46l.1-.5s.1-.4.4-.6c.2-.2.5-.2.8-.2s1.1-.1 1.7 0c.2 0 .4.2.5.3.1.3-.1 1-.1 1"
			}),
			/* @__PURE__ */ (0, X.jsx)("path", {
				fill: "#D13239",
				d: "m63.8 31.8 1 5.5 2.8-5.5h1.6l-4.1 7.9s-.7 1.4-1.2 1.8-.7.5-1.1.6-.5.1-.9 0l-.4-.1.2-1.4s.6.1 1 0 .7-.8.7-.8l.2-.3-1.5-7.6c.1-.1 1.6-.1 1.7-.1"
			}),
			/* @__PURE__ */ (0, X.jsx)("path", {
				fill: "currentColor",
				d: "M69.7 32.6h1.6l.1-.6s.2-1.1.6-1.4c.1-.1.3-.1.6-.2.4-.1 1-.1 1.4-.1.7 0 .9 0 1.6.1s.5.8.5.8l-.1 1s-.1.5-.2.7-.5.4-.8.5c-.5.2-2.4.7-2.4.7l-1.4.4s-.9.3-1.4.8c-.4.4-.7 1-.8 1.5-.1.3-.4 2.6-.4 2.6h7.8l.3-1.6h-6.2l.1-.6s.1-.7.3-.9c.1-.1.1-.2.6-.3l1.3-.4 2.3-.6s1.3-.3 1.8-1 .7-2 .7-2 .1-1.3 0-1.7-.5-.9-.9-1.1c-.5-.2-.9-.3-2.4-.3s-2.1.1-2.8.4-1.1.7-1.4 1.4a13 13 0 0 0-.4 1.9m14.8 3.7 1.1-6.6h-1.9l-6.1 6.5-.3 1.7h5.3l-.4 2.3h1.6l.4-2.3h1.5l.3-1.6zm-1.6 0h-3.4l4.2-4.4zM26 29.8h5s1.1-.9 1.9-1.5 2.2-1.5 2.2-1.5l-2.8-1.3s-2.4 1.5-3.4 2.2c-.9.6-2.9 2.1-2.9 2.1m10.7-3.9-2.3-1.6c1.6-.9 3.2-1.6 4.9-2.3 2.8-1.1 4.3-1.6 4.3-1.6l.5 2.2s-2.7.9-4.2 1.6c-1.7.8-3.2 1.7-3.2 1.7m9.1-3.7-.4-2.3s2.9-.8 5.5-1.2S57 18 57 18l-1.2 3.5s-3-.4-5.9 0c-1.4.1-2.8.3-4.1.7m11.8-.5 1.9-3.9s4.2-.1 7.9.5 7 1.4 6.9 1.5l-9.2 4.8s-2.2-1.4-4.8-2.2c-1.6-.4-2.7-.7-2.7-.7m9.1 4 2 1.5h16.7s0-.5-.5-1.3c-.3-.5-.8-1-1.3-1.5-.2-.2-1-.8-1.5-1.2-1.5-1-2.3-1.3-3.8-2z"
			}),
			/* @__PURE__ */ (0, X.jsx)("path", {
				fill: "#D13239",
				d: "M27.1 31.8c-.6 0-1.2.2-1.7.5l.1-.5h-1.7l-1.3 7.5h1.7l.7-4.2c.1-.8.8-1.9 2-1.9h.9l.3-1.5c-.1.1-1 .1-1 .1"
			})
		]
	});
}
function Jf({ instant: e = !1, className: t }) {
	return /* @__PURE__ */ (0, X.jsxs)("svg", {
		viewBox: "0 0 24 24",
		fill: "none",
		className: Y("text-zinc-900", t ?? "size-[21px] shrink-0"),
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, X.jsx)("path", {
				d: "M3.5 9.5L12 4.5L20.5 9.5H3.5Z",
				fill: "currentColor",
				fillOpacity: "0.08",
				stroke: "currentColor",
				strokeWidth: "1.75",
				strokeLinecap: "round",
				strokeLinejoin: "round"
			}),
			/* @__PURE__ */ (0, X.jsx)("path", {
				d: "M6.25 10V18M10.1 10V18M13.9 10V18M17.75 10V18",
				stroke: "currentColor",
				strokeWidth: "1.75",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ (0, X.jsx)("path", {
				d: "M3.5 18.75H20.5",
				stroke: "currentColor",
				strokeWidth: "1.85",
				strokeLinecap: "round"
			}),
			e ? /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)("circle", {
				cx: "19",
				cy: "5.5",
				r: "4.6",
				fill: "var(--button-bg-primary, #7C3AED)",
				stroke: "#FFFFFF",
				strokeWidth: "1.5"
			}), /* @__PURE__ */ (0, X.jsx)("path", {
				d: "M19.5 3.1L17.2 6h1.6l-.4 2.1L20.8 5.1h-1.6l.3-2Z",
				fill: "var(--button-text-primary, #FFFFFF)"
			})] }) : null
		]
	});
}
function Yf({ className: e }) {
	return /* @__PURE__ */ (0, X.jsxs)("svg", {
		viewBox: "0 0 28 20",
		fill: "none",
		className: e ?? "h-5 w-7 shrink-0",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, X.jsx)("rect", {
				x: "0.75",
				y: "0.75",
				width: "26.5",
				height: "18.5",
				rx: "3.25",
				fill: "#FFFFFF",
				stroke: "#C5CBD6",
				strokeWidth: "1.25"
			}),
			/* @__PURE__ */ (0, X.jsx)("rect", {
				x: "1.4",
				y: "4.2",
				width: "25.2",
				height: "3.4",
				fill: "#9CA3AF"
			}),
			/* @__PURE__ */ (0, X.jsx)("rect", {
				x: "3.5",
				y: "10.6",
				width: "8.5",
				height: "3.4",
				rx: "1",
				fill: "#E5E7EB"
			}),
			/* @__PURE__ */ (0, X.jsx)("rect", {
				x: "12.5",
				y: "9.4",
				width: "13",
				height: "7",
				rx: "3.5",
				fill: "#6B7280"
			}),
			/* @__PURE__ */ (0, X.jsx)("text", {
				x: "19",
				y: "14.55",
				textAnchor: "middle",
				fill: "#FFFFFF",
				fontSize: "5",
				fontWeight: "700",
				letterSpacing: "0.15",
				fontFamily: "-apple-system, BlinkMacSystemFont, Arial, sans-serif",
				children: "123"
			})
		]
	});
}
// src/components/cashier-ds/withdraw-cash-flow.tsx
var Xf = [
	{
		id: "bank-transfer",
		name: "Bank transfer",
		description: "To your bank account",
		eta: "1–2 business days",
		feeRate: .02,
		icon: Le,
		flow: "bank"
	},
	{
		id: "card",
		name: "Card",
		description: "Visa or Mastercard",
		eta: "1–2 business days",
		feeRate: .03,
		icon: Ce,
		brand: "card",
		flow: "card"
	},
	{
		id: "blik",
		name: "BLIK",
		description: "To your linked bank account",
		eta: "Up to 24 hours",
		feeRate: 0,
		icon: Le,
		brand: "blik",
		flow: "bank"
	},
	{
		id: "revolut",
		name: "Revolut",
		description: "To your Revolut account",
		eta: "1–2 business days",
		feeRate: 0,
		icon: st,
		brand: "revolut",
		flow: "wallet"
	}
], Zf = [
	{
		id: "card-4242",
		methodId: "card",
		title: "Visa •••• 4242",
		subtitle: "Anna Kowalska"
	},
	{
		id: "bank-mbank",
		methodId: "bank-transfer",
		title: "mBank",
		subtitle: "PL61 •••• •••• 2874"
	},
	{
		id: "blik-mbank",
		methodId: "blik",
		title: "mBank",
		subtitle: "PL61 •••• •••• 2874"
	},
	{
		id: "revolut-me",
		methodId: "revolut",
		title: "Revolut",
		subtitle: "anna@example.com"
	}
];
function Qf({ item: e, flow: t }) {
	let n = t === "bank" ? Nd(e.title) : void 0;
	if (n) return /* @__PURE__ */ (0, X.jsx)(vf, {
		className: "px-1.5 py-1",
		children: /* @__PURE__ */ (0, X.jsx)("img", {
			src: n,
			alt: "",
			className: "max-h-full max-w-full object-contain"
		})
	});
	let r = `${e.title} ${e.subtitle ?? ""}`.toLowerCase();
	return t === "card" ? r.includes("visa") ? /* @__PURE__ */ (0, X.jsx)(vf, { children: /* @__PURE__ */ (0, X.jsx)(Gf, {
		className: "h-[11px] w-auto shrink-0",
		"aria-hidden": "true"
	}) }) : r.includes("master") ? /* @__PURE__ */ (0, X.jsx)(vf, { children: /* @__PURE__ */ (0, X.jsx)(Kf, {
		className: "h-[14px] w-auto shrink-0",
		"aria-hidden": "true"
	}) }) : /* @__PURE__ */ (0, X.jsx)(vf, { children: /* @__PURE__ */ (0, X.jsx)(Vf, {}) }) : t === "wallet" ? r.includes("revolut") ? /* @__PURE__ */ (0, X.jsx)(vf, { children: /* @__PURE__ */ (0, X.jsx)("img", {
		src: "../assets/cashier-slides/payment-logos/revolut.svg",
		alt: "",
		className: "h-[17px] w-auto shrink-0",
		"aria-hidden": "true"
	}) }) : r.includes("skrill") ? /* @__PURE__ */ (0, X.jsx)(vf, { children: /* @__PURE__ */ (0, X.jsx)(E, {
		variant: "light",
		size: 28,
		className: "shrink-0",
		"aria-hidden": "true"
	}) }) : r.includes("neteller") ? /* @__PURE__ */ (0, X.jsx)(vf, { children: /* @__PURE__ */ (0, X.jsx)(C, {
		variant: "light",
		size: 22,
		className: "shrink-0",
		"aria-hidden": "true"
	}) }) : /* @__PURE__ */ (0, X.jsx)(vf, { children: /* @__PURE__ */ (0, X.jsx)(st, {
		className: "size-5 text-zinc-900",
		"aria-hidden": "true"
	}) }) : /* @__PURE__ */ (0, X.jsx)(vf, { children: /* @__PURE__ */ (0, X.jsx)(Jf, {}) });
}
function $f({ currency: e = "PLN", locale: t = "pl-PL", balance: n = 250, methods: r = Xf, destinations: i = Zf, minimum: a = 100, maximum: o = 5e3, quickAmounts: s = [
	100,
	250,
	500,
	1e3
], onAddDestination: c, onCancelAddDestination: l, addDestinationSlot: u, addDestinationFooter: d, selectedDestinationId: f, onSelectDestination: p, onConfirm: m, onCancel: h, onExit: g, variant: v = "full", initialScreen: y, initialAmount: b, initialDestinationId: x, balanceVisible: S, onToggleBalanceVisible: C, winningsTaxThreshold: w, winningsTaxRate: T, className: E }) {
	let [D, O] = (0, _.useState)(!0), k = S ?? D, A = C ?? (() => O((e) => !e)), j = (0, _.useId)(), M = Rd(e), [N, P] = (0, _.useState)(y ?? (v === "full" ? "hub" : "destination")), [F, ee] = (0, _.useState)(b ?? ""), [te, ne] = (0, _.useState)(() => {
		if (x) {
			let e = i.find((e) => e.id === x);
			if (e) return e.methodId;
		}
		return r[0]?.id ?? "";
	}), [I, re] = (0, _.useState)(x ?? null), L = p ? f ?? null : I, [ie, oe] = (0, _.useState)(!1), [se, R] = (0, _.useState)(!1), [ce, le] = (0, _.useState)(!1), [ue, de] = (0, _.useState)(!1), [z, fe] = (0, _.useState)(n), pe = !!m, me = pe ? n : z, ge = /* @__PURE__ */ (0, X.jsx)(Pf, {
		value: Gd(me, e, t),
		visible: k,
		onToggleVisible: A
	}), _e = (0, _.useMemo)(() => pe ? () => {} : fe, [pe]), [ve, ye] = (0, _.useState)([]), [be, xe] = (0, _.useState)(null), Se = (0, _.useRef)(null);
	(0, _.useEffect)(() => {
		Se.current?.focus({ preventScroll: !0 });
	}, [N]);
	let B = r.find((e) => e.id === te) ?? r[0], we = B?.feeRate ?? 0, V = i.filter((e) => e.methodId === B?.id), Te = V.filter((e) => !e.disabled), Ee = V.filter((e) => e.disabled), De = B?.flow === "bank" ? "Add a new account" : B?.flow === "card" ? "Add a new card" : "Add a new wallet", Oe = B?.flow === "wallet" ? "Must match the email you used to deposit" : B?.flow === "card" ? "Card must be in your name" : "Account must be in your name", ke = B?.flow === "bank" ? "Add a payout account" : B?.flow === "card" ? "Add a payout card" : "Add a payout wallet", Ae = B?.flow === "card" ? "Withdrawals go to this card. It must be in your name and verified." : B?.flow === "wallet" ? "Withdrawals go to this wallet. It must match the email you used to deposit." : "Withdrawals go to this account. It must be in your name.", je = !!u, Me = L && Te.some((e) => e.id === L) ? L : Te[0]?.id ?? null, Ne = Te.find((e) => e.id === Me) ?? null, Pe = (e) => {
		re(e), p?.(e);
	}, Fe = qd(F, t, M), Ie = zd(Fe * we, M), Le = zd(Fe + Ie, M), Re = Math.min(o, zd(we >= 1 ? 0 : me / (1 + we), M)), ze = o < me - .005, Be = Fe > o ? `The maximum is ${Gd(o, e, t)}.` : F !== "" && F !== "0" && Fe < a ? `The minimum is ${Gd(a, e, t)}.` : Le > me + 2 ** -52 ? "Amount plus fee exceeds your available balance." : null, Ve = !Be && Fe >= a && Fe <= o && Le <= me + 2 ** -52, He = s.filter((e) => e >= a && e <= Re), Ue = He.includes(Fe) ? Fe : null, We = Gd(Fe, e, t), Ke = Gd(Ie, e, t), qe = Gd(Le, e, t), Je = Gd(me, e, t), Ye = B ? Math.round(B.feeRate * 100) : 0, Xe = () => {
		P(v === "full" ? "hub" : "destination"), ee(""), le(!1), oe(!1), h?.();
	}, Ze = v === "embedded" ? g : Xe, Qe = () => {
		if (!Ve || !B || !Ne) return;
		let e = {
			methodId: B.id,
			methodName: B.name,
			destinationId: Ne.id,
			destinationTitle: Ne.title,
			amount: Fe,
			fee: Ie,
			total: Le
		};
		m ? m(e) : le(!0);
	};
	(0, _.useEffect)(() => {
		if (!ce) return;
		let e = window.setTimeout(() => {
			_e((e) => Math.max(0, e - Le)), ye((e) => [{
				id: `withdrawal-${e.length + 1}`,
				methodName: B?.name ?? "",
				destinationTitle: Ne?.title ?? "",
				amount: Fe,
				fee: Ie,
				total: Le
			}, ...e]), xe({
				total: Le,
				fee: Ie
			}), le(!1), P("hub"), de(!0), ee("");
		}, 1100);
		return () => window.clearTimeout(e);
	}, [
		ce,
		Le,
		Fe,
		Ie,
		B?.name,
		Ne?.title,
		_e
	]), (0, _.useEffect)(() => {
		if (!ue) return;
		let e = window.setTimeout(() => de(!1), 5e3);
		return () => window.clearTimeout(e);
	}, [ue]);
	let $e = !!Ne, et = Ne?.title.includes("•") ? Ne.title.slice(Ne.title.indexOf("•")) : null, tt = B?.flow === "bank" ? "your bank" : B?.flow === "card" ? et ?? "your card" : B?.name;
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		className: Y("relative flex h-full min-h-0 flex-col", E),
		children: [
			N === "hub" ? /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)(Zd, {
				title: "Cash",
				titleRef: Se
			}), /* @__PURE__ */ (0, X.jsx)("div", {
				className: "min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-5 pb-8",
				children: /* @__PURE__ */ (0, X.jsxs)("div", {
					className: "mt-4 grid gap-8",
					children: [/* @__PURE__ */ (0, X.jsxs)("div", {
						className: "grid gap-3",
						children: [/* @__PURE__ */ (0, X.jsxs)("div", {
							className: "flex items-center gap-3 rounded-card bg-surface-2 p-4",
							children: [/* @__PURE__ */ (0, X.jsx)("span", {
								className: "flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-3",
								children: /* @__PURE__ */ (0, X.jsx)(st, {
									className: "size-5",
									"aria-hidden": "true"
								})
							}), /* @__PURE__ */ (0, X.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, X.jsx)("p", {
									className: "type-caption-1 text-muted-foreground",
									children: "Cash balance"
								}), /* @__PURE__ */ (0, X.jsx)("p", {
									className: "mt-1",
									children: /* @__PURE__ */ (0, X.jsx)(of, {
										value: Je,
										size: "title2"
									})
								})]
							})]
						}), /* @__PURE__ */ (0, X.jsx)(ef, {
							onClick: () => P("destination"),
							children: "Withdraw cash"
						})]
					}), /* @__PURE__ */ (0, X.jsxs)("section", {
						"aria-labelledby": "activity-title",
						className: "grid gap-3",
						children: [/* @__PURE__ */ (0, X.jsx)("h2", {
							id: "activity-title",
							"data-section-label": !0,
							className: "type-footnote font-medium text-muted-foreground",
							children: "Recent activity"
						}), ve.length > 0 ? /* @__PURE__ */ (0, X.jsx)("div", {
							className: "grid gap-2",
							children: ve.map((n) => /* @__PURE__ */ (0, X.jsxs)("div", {
								className: "flex items-center gap-3 rounded-card bg-surface-2 px-4 py-3",
								children: [
									/* @__PURE__ */ (0, X.jsx)("span", {
										className: "flex size-10 shrink-0 items-center justify-center rounded-full bg-danger-surface text-danger",
										children: /* @__PURE__ */ (0, X.jsx)(ae, {
											className: "size-5",
											"aria-hidden": "true"
										})
									}),
									/* @__PURE__ */ (0, X.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, X.jsx)("p", {
											className: "type-callout text-foreground font-medium",
											children: "Cash withdrawal"
										}), /* @__PURE__ */ (0, X.jsxs)("p", {
											className: "type-footnote mt-0.5 truncate text-muted-foreground font-normal",
											children: [
												"Today · ",
												n.destinationTitle || n.methodName,
												" · Fee",
												" ",
												Gd(n.fee, e, t)
											]
										})]
									}),
									/* @__PURE__ */ (0, X.jsxs)("p", {
										className: "shrink-0 type-subheadline font-semibold tabular-nums text-foreground",
										children: ["−", Gd(n.total, e, t)]
									})
								]
							}, n.id))
						}) : /* @__PURE__ */ (0, X.jsx)("p", {
							className: "rounded-card bg-surface-2 p-4 type-subheadline text-muted-foreground font-normal",
							children: "Your cash withdrawals will appear here."
						})]
					})]
				})
			})] }) : null,
			N === "destination" ? /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [
				/* @__PURE__ */ (0, X.jsx)(Zd, {
					title: tt ? `Withdraw to ${tt}` : "Withdraw",
					titleRef: Se,
					subtitle: ge,
					onBack: () => v === "full" ? P("hub") : Xe(),
					onClose: Ze
				}),
				/* @__PURE__ */ (0, X.jsx)("div", {
					className: "cashier-push flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto px-5 pb-6",
					children: /* @__PURE__ */ (0, X.jsxs)("div", {
						className: Y("flex min-h-full flex-col gap-5", !Ne && "justify-center"),
						children: [
							v === "full" && r.length > 1 ? /* @__PURE__ */ (0, X.jsxs)("div", {
								className: "grid gap-1",
								children: [/* @__PURE__ */ (0, X.jsx)("p", {
									"data-section-label": !0,
									className: "type-footnote font-medium text-muted-foreground",
									children: "Withdrawal method"
								}), /* @__PURE__ */ (0, X.jsx)(df, {
									name: B?.name ?? "",
									onClick: () => oe(!0)
								})]
							}) : null,
							/* @__PURE__ */ (0, X.jsxs)("div", {
								className: "grid gap-2",
								children: [B?.flow === "card" && Ne ? null : /* @__PURE__ */ (0, X.jsx)("h2", {
									"data-section-label": !0,
									className: "type-footnote font-medium text-muted-foreground",
									children: B?.flow === "card" ? "Payout card" : "Where should the money go?"
								}), B?.flow === "card" ? Ne ? /* @__PURE__ */ (0, X.jsxs)("div", {
									className: "grid gap-1",
									children: [/* @__PURE__ */ (0, X.jsx)("span", {
										"data-section-label": !0,
										className: "type-footnote font-medium text-muted-foreground",
										children: "Payout card"
									}), Te.length > 1 || Ee.length > 0 ? /* @__PURE__ */ (0, X.jsxs)("button", {
										type: "button",
										onClick: () => R(!0),
										className: "flex w-full items-center gap-3 rounded-card bg-surface-2 px-3 py-2 text-left transition-[background-color,transform] duration-150 hover:bg-surface-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.99]",
										children: [
											/* @__PURE__ */ (0, X.jsx)(Qf, {
												item: Ne,
												flow: "card"
											}),
											/* @__PURE__ */ (0, X.jsxs)("span", {
												className: "min-w-0 flex-1",
												children: [/* @__PURE__ */ (0, X.jsx)("span", {
													className: "type-subheadline block truncate text-foreground tabular-nums font-semibold",
													children: Ne.title
												}), Ne.subtitle ? /* @__PURE__ */ (0, X.jsx)("span", {
													className: "type-caption-1 mt-0.5 block truncate tabular-nums text-muted-foreground font-normal",
													children: Ne.subtitle
												}) : null]
											}),
											/* @__PURE__ */ (0, X.jsxs)("span", {
												className: "inline-flex shrink-0 items-center gap-1 type-footnote font-semibold text-primary-text",
												children: [/* @__PURE__ */ (0, X.jsx)("span", { children: "Change" }), /* @__PURE__ */ (0, X.jsx)(he, {
													className: "size-3.5",
													"aria-hidden": "true"
												})]
											})
										]
									}) : /* @__PURE__ */ (0, X.jsxs)("div", {
										className: "flex w-full items-center gap-3 rounded-card bg-surface-2 px-3 py-2",
										children: [/* @__PURE__ */ (0, X.jsx)(Qf, {
											item: Ne,
											flow: "card"
										}), /* @__PURE__ */ (0, X.jsxs)("span", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, X.jsx)("span", {
												className: "type-subheadline block truncate text-foreground tabular-nums font-semibold",
												children: Ne.title
											}), Ne.subtitle ? /* @__PURE__ */ (0, X.jsx)("span", {
												className: "type-caption-1 mt-0.5 block truncate tabular-nums text-muted-foreground font-normal",
												children: Ne.subtitle
											}) : null]
										})]
									})]
								}) : /* @__PURE__ */ (0, X.jsx)("div", {
									className: "my-auto w-full py-2",
									children: /* @__PURE__ */ (0, X.jsx)(jf, {
										icon: /* @__PURE__ */ (0, X.jsx)(Ce, {
											className: "size-14 text-primary",
											"aria-hidden": "true"
										}),
										title: "No eligible cards yet",
										description: "Withdrawals can only return to a card you’ve used for a deposit. Make a card deposit first, or withdraw to your bank account.",
										action: h ? "Choose another method" : void 0,
										onAction: h
									})
								}) : Te.length > 3 && Ne ? /* @__PURE__ */ (0, X.jsxs)("button", {
									type: "button",
									onClick: () => R(!0),
									className: "flex w-full items-center gap-3 rounded-card bg-surface-2 px-4 py-3 text-left transition-[background-color,transform] duration-150 hover:bg-surface-3/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.99] dark:bg-surface-2 dark:hover:bg-surface-3/70",
									children: [
										/* @__PURE__ */ (0, X.jsx)(Qf, {
											item: Ne,
											flow: B?.flow
										}),
										/* @__PURE__ */ (0, X.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, X.jsx)("p", {
												className: "type-callout truncate text-foreground font-medium",
												children: Ne.title
											}), Ne.subtitle ? /* @__PURE__ */ (0, X.jsx)("p", {
												className: "type-caption-1 mt-0.5 truncate tabular-nums text-muted-foreground font-normal",
												children: Ne.subtitle
											}) : null]
										}),
										/* @__PURE__ */ (0, X.jsxs)("span", {
											className: "inline-flex shrink-0 items-center gap-0.5 type-footnote font-medium text-primary-text",
											children: [/* @__PURE__ */ (0, X.jsx)("span", { children: "Change" }), /* @__PURE__ */ (0, X.jsx)(he, {
												className: "size-4",
												"aria-hidden": "true"
											})]
										})
									]
								}) : /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [Te.length > 0 ? /* @__PURE__ */ (0, X.jsx)(ff, {
									label: "Destination",
									children: Te.map((e) => /* @__PURE__ */ (0, X.jsx)(_f, {
										icon: /* @__PURE__ */ (0, X.jsx)(Qf, {
											item: e,
											flow: B?.flow
										}),
										title: e.title,
										description: e.subtitle,
										selected: e.id === Me,
										onClick: () => Pe(e.id)
									}, e.id))
								}) : null, c && B ? /* @__PURE__ */ (0, X.jsx)(zf, {
									title: De,
									hint: Oe,
									onClick: () => c(B.id)
								}) : null] })]
							}),
							Ne ? /* @__PURE__ */ (0, X.jsxs)("div", {
								className: "grid gap-2",
								children: [/* @__PURE__ */ (0, X.jsxs)(Sf, { children: [B?.eta ? /* @__PURE__ */ (0, X.jsx)($, {
									label: "Estimated arrival",
									value: B.eta
								}) : null, /* @__PURE__ */ (0, X.jsx)($, {
									label: "Withdrawal fee",
									value: B?.feeRate ? `${Ye}%` : "No fee"
								})] }), /* @__PURE__ */ (0, X.jsx)("p", {
									className: "px-1 type-caption-1 text-muted-foreground",
									children: B?.flow === "card" ? "Withdrawals can only return to cards you’ve used to deposit." : "Withdrawals return to the same method used for your deposit."
								})]
							}) : null
						]
					})
				}),
				B?.flow !== "card" || Ne ? /* @__PURE__ */ (0, X.jsx)("div", {
					className: "relative z-10 shrink-0 border-t border-hairline bg-background/85 px-5 pb-6 pt-3 backdrop-blur-xl",
					children: /* @__PURE__ */ (0, X.jsx)(ef, {
						disabled: !$e,
						onClick: () => P("amount"),
						children: "Continue"
					})
				}) : null
			] }) : null,
			N === "amount" ? /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [
				/* @__PURE__ */ (0, X.jsx)(Zd, {
					title: "Amount",
					titleRef: Se,
					subtitle: ge,
					onBack: () => P("destination"),
					onClose: Ze
				}),
				/* @__PURE__ */ (0, X.jsx)("div", {
					className: "cashier-push min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-5 pb-4",
					children: /* @__PURE__ */ (0, X.jsxs)("div", {
						className: "grid gap-4",
						children: [/* @__PURE__ */ (0, X.jsxs)(hf, { children: [
							/* @__PURE__ */ (0, X.jsxs)("div", {
								className: "grid gap-2",
								children: [/* @__PURE__ */ (0, X.jsx)(lf, {
									id: j,
									label: "Withdrawal amount",
									value: F,
									currency: e,
									locale: t,
									error: !!Be,
									flat: !0,
									describedBy: Be ? `${j}-error` : `${j}-hint`,
									onChange: (e) => ee(Kd(e, t, M))
								}), Be ? /* @__PURE__ */ (0, X.jsx)("p", {
									id: `${j}-error`,
									role: "alert",
									className: "type-caption-1 text-danger",
									children: Be
								}) : Re < a ? /* @__PURE__ */ (0, X.jsxs)("p", {
									id: `${j}-hint`,
									className: "type-caption-1 text-muted-foreground tabular-nums",
									children: [
										"You need at least ",
										Gd(a, e, t),
										Ye > 0 ? " plus the fee" : "",
										" to withdraw. Add funds to continue."
									]
								}) : /* @__PURE__ */ (0, X.jsxs)("div", {
									className: "flex items-start justify-between gap-3",
									children: [/* @__PURE__ */ (0, X.jsxs)("p", {
										id: `${j}-hint`,
										className: "min-w-0 type-caption-1 text-muted-foreground tabular-nums",
										children: ["Up to ", /* @__PURE__ */ (0, X.jsx)("span", {
											className: "font-medium text-foreground",
											children: Gd(Re, e, t)
										})]
									}), /* @__PURE__ */ (0, X.jsx)("button", {
										type: "button",
										onClick: () => ee(String(Number(Re.toFixed(M)))),
										"aria-label": `Withdraw all ${Gd(Re, e, t)}`,
										className: "shrink-0 rounded type-caption-1 font-semibold text-primary-text transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
										children: "Withdraw all"
									})]
								})]
							}),
							ze ? /* @__PURE__ */ (0, X.jsxs)("p", {
								className: "type-caption-1 text-muted-foreground tabular-nums",
								children: [
									B?.flow === "card" ? "Card limit" : "Limit",
									" ",
									Gd(o, e, t),
									" per withdrawal"
								]
							}) : null,
							He.length > 0 ? /* @__PURE__ */ (0, X.jsx)(uf, {
								amounts: He,
								format: (e) => Wd(e, t),
								value: Ue,
								surface: "card",
								onSelect: (e) => ee(String(e))
							}) : null
						] }), /* @__PURE__ */ (0, X.jsxs)(Sf, {
							variant: "receipt",
							children: [
								/* @__PURE__ */ (0, X.jsx)($, {
									label: "Destination",
									value: Ne?.title ?? "—"
								}),
								B?.eta ? /* @__PURE__ */ (0, X.jsx)($, {
									label: "Arrives",
									value: B.eta
								}) : null,
								/* @__PURE__ */ (0, X.jsx)($, {
									label: Fe > 0 && Ye > 0 ? `Fee (${Ye}%)` : "Fee",
									value: Fe > 0 ? Gd(Ie, e, t) : Ye > 0 ? `${Ye}% of amount` : Gd(0, e, t),
									valueClassName: Fe <= 0 ? "text-muted-foreground" : void 0
								}),
								Fe > 0 ? /* @__PURE__ */ (0, X.jsx)($, {
									label: "Total deducted",
									value: Gd(Le, e, t),
									emphasis: !0
								}) : null
							]
						})]
					})
				}),
				/* @__PURE__ */ (0, X.jsx)("div", {
					className: "relative z-10 shrink-0 border-t border-hairline bg-background/85 px-5 pb-6 pt-3 backdrop-blur-xl",
					children: /* @__PURE__ */ (0, X.jsx)(ef, {
						disabled: !Ve,
						onClick: () => P("review"),
						children: "Review"
					})
				})
			] }) : null,
			N === "review" ? /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [
				/* @__PURE__ */ (0, X.jsx)(Zd, {
					title: "Review",
					titleRef: Se,
					subtitle: ge,
					onBack: ce ? void 0 : () => P("amount"),
					onClose: ce ? void 0 : Ze
				}),
				/* @__PURE__ */ (0, X.jsxs)("div", {
					className: "cashier-push min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-5 pb-4",
					children: [
						/* @__PURE__ */ (0, X.jsx)(sf, {
							value: We,
							label: "Withdrawal amount",
							className: "text-center"
						}),
						/* @__PURE__ */ (0, X.jsxs)(Sf, {
							className: "mt-6",
							children: [
								/* @__PURE__ */ (0, X.jsx)($, {
									label: "You withdraw",
									value: We
								}),
								/* @__PURE__ */ (0, X.jsx)($, {
									label: "Destination",
									value: Ne?.title ?? "—"
								}),
								B?.eta ? /* @__PURE__ */ (0, X.jsx)($, {
									label: "Arrives",
									value: B.eta
								}) : null,
								/* @__PURE__ */ (0, X.jsx)($, {
									label: "Fee",
									value: Ke
								}),
								/* @__PURE__ */ (0, X.jsx)($, {
									label: "Total deducted",
									value: qe,
									emphasis: !0
								})
							]
						}),
						T !== void 0 && w !== void 0 && Fe > w ? /* @__PURE__ */ (0, X.jsxs)(Af, {
							tone: "neutral",
							title: "Winnings tax may apply",
							className: "mt-4",
							children: [
								"Where this payout includes winnings from a single prize over",
								" ",
								Gd(w, e, t),
								", we withhold",
								" ",
								Math.round(T * 100),
								"% tax before payout, as required by Polish law."
							]
						}) : null
					]
				}),
				/* @__PURE__ */ (0, X.jsxs)("div", {
					className: "relative z-10 grid shrink-0 gap-2.5 border-t border-hairline bg-background/85 px-5 pb-5 pt-3 backdrop-blur-xl",
					children: [/* @__PURE__ */ (0, X.jsxs)(ef, {
						loading: ce,
						loadingLabel: "Processing…",
						onClick: Qe,
						children: ["Withdraw ", We]
					}), /* @__PURE__ */ (0, X.jsx)(Nf, { label: "Encrypted & secure transaction" })]
				})
			] }) : null,
			/* @__PURE__ */ (0, X.jsx)(Qd, {
				open: ie,
				title: "Withdrawal methods",
				onClose: () => oe(!1),
				children: /* @__PURE__ */ (0, X.jsx)(ff, {
					label: "Withdrawal methods",
					children: r.map((e) => {
						let t = e.icon, n = Math.round(e.feeRate * 100), r = [e.eta, n ? `${n}% fee` : "No fee"].filter(Boolean);
						return /* @__PURE__ */ (0, X.jsx)(_f, {
							icon: e.brand === "blik" ? /* @__PURE__ */ (0, X.jsx)(vf, { children: /* @__PURE__ */ (0, X.jsx)(Hf, {
								className: "h-[14px] w-auto shrink-0",
								"aria-hidden": "true"
							}) }) : e.brand === "revolut" ? /* @__PURE__ */ (0, X.jsx)(vf, { children: /* @__PURE__ */ (0, X.jsx)("img", {
								src: "../assets/cashier-slides/payment-logos/revolut.svg",
								alt: "",
								className: "h-[17px] w-auto shrink-0",
								"aria-hidden": "true"
							}) }) : /* @__PURE__ */ (0, X.jsx)(vf, { children: /* @__PURE__ */ (0, X.jsx)(t, {
								className: "size-5 text-foreground",
								"aria-hidden": "true"
							}) }),
							title: e.name,
							description: r.join(" · "),
							selected: e.id === te,
							onClick: () => {
								ne(e.id), oe(!1);
							}
						}, e.id);
					})
				})
			}),
			/* @__PURE__ */ (0, X.jsx)(Qd, {
				open: se,
				title: B?.flow === "card" ? "Saved cards" : "Choose destination",
				onClose: () => R(!1),
				footer: B?.flow === "card" ? /* @__PURE__ */ (0, X.jsx)("p", {
					className: "type-caption-1 text-center text-muted-foreground font-normal",
					children: "For security, withdrawals can only return to cards used for a deposit."
				}) : c && B ? /* @__PURE__ */ (0, X.jsxs)(ef, {
					variant: "secondary",
					onClick: () => {
						R(!1), c(B.id);
					},
					children: [/* @__PURE__ */ (0, X.jsx)(Ge, {
						className: "size-4",
						"aria-hidden": "true"
					}), De]
				}) : void 0,
				children: /* @__PURE__ */ (0, X.jsxs)("div", {
					className: "grid gap-3",
					children: [Te.length > 0 ? /* @__PURE__ */ (0, X.jsx)(ff, {
						label: B?.flow === "card" ? "Saved cards" : "Destination",
						children: Te.map((e) => /* @__PURE__ */ (0, X.jsx)(_f, {
							icon: /* @__PURE__ */ (0, X.jsx)(Qf, {
								item: e,
								flow: B?.flow
							}),
							title: e.title,
							description: e.subtitle,
							selected: e.id === Me,
							onClick: () => {
								Pe(e.id), R(!1);
							}
						}, e.id))
					}) : null, Ee.length > 0 ? /* @__PURE__ */ (0, X.jsxs)("div", {
						className: Y("grid gap-2", Te.length > 0 && "mt-1"),
						children: [/* @__PURE__ */ (0, X.jsx)("p", {
							"data-section-label": !0,
							className: "type-footnote font-medium text-muted-foreground",
							children: "Expired"
						}), Ee.map((e) => /* @__PURE__ */ (0, X.jsxs)("div", {
							"aria-disabled": "true",
							className: "flex w-full items-center gap-3 rounded-card bg-surface-2 px-4 py-3 opacity-60",
							children: [
								/* @__PURE__ */ (0, X.jsx)("span", {
									className: "flex h-8 w-[52px] shrink-0 items-center justify-center",
									children: /* @__PURE__ */ (0, X.jsx)(Qf, {
										item: e,
										flow: B?.flow
									})
								}),
								/* @__PURE__ */ (0, X.jsxs)("span", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, X.jsx)("span", {
										className: "type-callout block text-foreground tabular-nums font-medium",
										children: e.title
									}), e.subtitle ? /* @__PURE__ */ (0, X.jsx)("span", {
										className: "type-footnote mt-0.5 block truncate tabular-nums text-muted-foreground font-normal",
										children: e.subtitle
									}) : null]
								}),
								/* @__PURE__ */ (0, X.jsx)("span", {
									className: "shrink-0 type-caption-1 font-medium text-danger",
									children: e.statusLabel ?? "Expired"
								})
							]
						}, e.id))]
					}) : null]
				})
			}),
			/* @__PURE__ */ (0, X.jsx)(Qd, {
				open: je,
				title: ke,
				description: Ae,
				onClose: () => l?.(),
				footer: d,
				children: u
			}),
			ue ? /* @__PURE__ */ (0, X.jsx)(wf, {
				title: "Withdrawal requested",
				description: `${Gd(be?.total ?? Le, e, t)} reserved. Available balance ${Je}.`,
				className: "absolute inset-x-4 top-4 z-30"
			}) : null
		]
	});
}
// src/components/cashier-ds/kyc-verification-flow.tsx
var ep = {
	"id-card": "Polish ID card",
	passport: "Passport",
	"residence-card": "Residence card (Karta pobytu)",
	mobywatel: "mObywatel (mDowód)"
}, tp = {
	personal: {
		description: "Your name or PESEL didn’t match your ID. Check your details and try again.",
		ctaLabel: "Update personal details",
		step: "personal"
	},
	document: {
		description: "Your ID photo was blurry or cut off. Retake a clear photo so we can finish checking your account.",
		ctaLabel: "Retake ID photo",
		step: "document"
	},
	bank: {
		description: "Your bank account must be in your legal name. Update your IBAN and try again.",
		ctaLabel: "Update bank account",
		step: "bank"
	}
}, np = [
	{
		value: "id-card",
		label: "Polish ID card",
		subtitle: "Dowód osobisty · Front and back",
		icon: /* @__PURE__ */ (0, X.jsx)("img", {
			src: "kyc-icons/polish-id-card.png",
			alt: "",
			className: "h-[27px] w-10 rounded-badge object-contain"
		})
	},
	{
		value: "mobywatel",
		label: "mObywatel app",
		subtitle: "Scan QR code in mObywatel · Recommended",
		icon: /* @__PURE__ */ (0, X.jsx)("img", {
			src: "kyc-icons/mobywatel.png",
			alt: "",
			className: "size-8 rounded-chip object-contain"
		})
	},
	{
		value: "residence-card",
		label: "Residence card",
		subtitle: "Karta pobytu · Front and back",
		icon: /* @__PURE__ */ (0, X.jsx)("img", {
			src: "kyc-icons/polish-residence-card.png",
			alt: "",
			className: "h-[27px] w-10 rounded-badge object-contain"
		})
	},
	{
		value: "passport",
		label: "Passport",
		subtitle: "Photo page only",
		icon: /* @__PURE__ */ (0, X.jsx)("img", {
			src: "kyc-icons/polish-passport.png",
			alt: "",
			className: "h-9 w-7 rounded-badge object-contain"
		})
	}
], rp = Pd([...jd.map((e) => e.name), "Other bank"]);
function ip(e) {
	return e.replace(/\D/g, "");
}
function ap(e) {
	let t = e.toUpperCase().replace(/[^A-Z0-9]/g, "");
	return t ? (t.startsWith("PL") ? t : `PL${t.replace(/^P?L?/, "")}`).slice(0, 28) : "";
}
function op(e) {
	let t = ip(e);
	return t.length < 4 ? t : `•••••••${t.slice(-4)}`;
}
function sp(e) {
	let t = e.replace(/\s+/g, "").toUpperCase();
	return t.length < 8 ? t : `${t.slice(0, 4)} •••• •••• ${t.slice(-4)}`;
}
function cp({ done: e, Icon: t }) {
	return /* @__PURE__ */ (0, X.jsx)("span", {
		className: Y("flex size-10 shrink-0 items-center justify-center rounded-full", e ? "bg-success-solid text-white" : "bg-surface-3 text-foreground"),
		"aria-hidden": "true",
		children: e ? /* @__PURE__ */ (0, X.jsx)(ue, {
			className: "size-5",
			strokeWidth: 2.5
		}) : /* @__PURE__ */ (0, X.jsx)(t, {
			className: "size-5",
			strokeWidth: 2.5
		})
	});
}
function lp({ done: e, icon: t, title: n, subtitle: r, onClick: i }) {
	return /* @__PURE__ */ (0, X.jsxs)("button", {
		type: "button",
		onClick: i,
		className: "group flex w-full min-w-0 items-center gap-3 rounded-card bg-surface-2 px-4 py-3 text-left transition-[background-color,transform] duration-150 hover:bg-surface-3/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.99] active:bg-surface-3",
		children: [
			/* @__PURE__ */ (0, X.jsx)(cp, {
				done: e,
				Icon: t
			}),
			/* @__PURE__ */ (0, X.jsxs)("span", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, X.jsx)("span", {
					className: "type-subheadline block text-foreground font-semibold",
					children: n
				}), /* @__PURE__ */ (0, X.jsx)("span", {
					className: "type-footnote mt-0.5 block truncate text-muted-foreground font-normal",
					children: r
				})]
			}),
			/* @__PURE__ */ (0, X.jsx)(he, {
				className: "size-4 shrink-0 text-text-tertiary transition-colors group-hover:text-primary",
				"aria-hidden": "true"
			})
		]
	});
}
function up({ icon: e = ke, label: t, hint: n, fileName: r, onSelectFile: i, onCapture: a, onClear: o }) {
	let s = (0, _.useRef)(null);
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		className: Y("grid gap-3 rounded-card p-4 transition-colors", r ? "bg-surface-2 ring-1 ring-success/30" : "bg-surface-2"),
		children: [/* @__PURE__ */ (0, X.jsxs)("div", {
			className: "flex items-start justify-between gap-3",
			children: [/* @__PURE__ */ (0, X.jsxs)("div", {
				className: "flex min-w-0 items-center gap-3",
				children: [/* @__PURE__ */ (0, X.jsx)("span", {
					className: Y("flex size-10 shrink-0 items-center justify-center rounded-full", r ? "bg-success-surface text-success" : "bg-surface-3 text-muted-foreground"),
					"aria-hidden": "true",
					children: r ? /* @__PURE__ */ (0, X.jsx)(ue, {
						className: "size-5",
						strokeWidth: 2.5
					}) : /* @__PURE__ */ (0, X.jsx)(e, { className: "size-5" })
				}), /* @__PURE__ */ (0, X.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, X.jsx)("p", {
						className: "type-callout text-foreground font-medium",
						children: t
					}), /* @__PURE__ */ (0, X.jsx)("p", {
						className: "type-caption-1 mt-0.5 truncate text-muted-foreground font-normal",
						children: r ? `${r} · Ready` : n
					})]
				})]
			}), r ? /* @__PURE__ */ (0, X.jsx)("button", {
				type: "button",
				onClick: o,
				className: "shrink-0 rounded px-1.5 py-1 type-footnote font-medium text-primary transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
				children: "Retake"
			}) : null]
		}), r ? null : /* @__PURE__ */ (0, X.jsxs)("div", {
			className: "grid grid-cols-2 gap-2",
			children: [
				/* @__PURE__ */ (0, X.jsx)(ef, {
					variant: "support",
					size: "sm",
					onClick: a,
					leadingIcon: /* @__PURE__ */ (0, X.jsx)(ce, {
						className: "size-4 shrink-0",
						"aria-hidden": "true"
					}),
					children: "Take photo"
				}),
				/* @__PURE__ */ (0, X.jsx)(ef, {
					variant: "support",
					size: "sm",
					onClick: () => s.current?.click(),
					leadingIcon: /* @__PURE__ */ (0, X.jsx)(rt, {
						className: "size-4 shrink-0",
						"aria-hidden": "true"
					}),
					children: "Upload file"
				}),
				/* @__PURE__ */ (0, X.jsx)("input", {
					ref: s,
					type: "file",
					accept: "image/*,.pdf",
					className: "sr-only",
					"aria-label": `Upload ${t}`,
					onChange: (e) => {
						let t = e.target.files?.[0];
						t && i(t.name), e.target.value = "";
					}
				})
			]
		})]
	});
}
function dp({ initialStep: e = "checklist", initialData: t, failureReason: n, failureDescription: r, onBack: i, onClose: a, onSubmit: o, onComplete: s, onContactSupport: c }) {
	let l = (0, _.useId)(), [u, d] = (0, _.useState)(e), f = (0, _.useRef)(null);
	(0, _.useEffect)(() => {
		f.current?.focus({ preventScroll: !0 });
	}, [u]);
	let [p, m] = (0, _.useState)(t?.fullName ?? ""), [h, g] = (0, _.useState)(t?.pesel ?? ""), [v, y] = (0, _.useState)(!1), [b, x] = (0, _.useState)(!!(t?.fullName && ip(t?.pesel ?? "").length === 11)), [S, C] = (0, _.useState)(t?.docType ?? "id-card"), [w, T] = (0, _.useState)(e === "bank" || e === "submitted" || e === "verified" || e === "rejected" ? "Document front photo" : null), [E, D] = (0, _.useState)(e === "bank" || e === "submitted" || e === "verified" || e === "rejected" ? "Document back photo" : null), [O, k] = (0, _.useState)(e === "bank" || e === "submitted" || e === "verified" || e === "rejected"), [A, j] = (0, _.useState)(t?.bankName ?? ""), [M, N] = (0, _.useState)(t?.iban ?? ""), [P, F] = (0, _.useState)(!1), [ee, te] = (0, _.useState)(!!(t?.bankName && Id(t?.iban ?? "", !0))), [ne, I] = (0, _.useState)(!1), re = b && O && ee, L = p.trim(), ie = ip(h), ae = L.split(/\s+/).filter(Boolean).length >= 2, oe = ie.length === 11, R = S === "id-card" || S === "residence-card", ce = S === "mobywatel" ? !!w : !!w && (!R || !!E), le = Id(M, !0), de = !!A && le, z = () => {
		y(!0), ae && oe && (x(!0), d(O ? "checklist" : "document"));
	}, fe = () => {
		ce && (k(!0), d(ee ? "checklist" : "bank"));
	}, pe = () => {
		F(!0), de && (te(!0), d("checklist"));
	}, me = () => {
		re ? (o({
			fullName: L,
			pesel: ie,
			docType: S,
			bankName: A,
			iban: ap(M)
		}), d("submitted")) : d(b ? O ? "bank" : "document" : "personal");
	}, he = () => {
		ne || (I(!0), window.setTimeout(() => {
			I(!1), d("verified");
		}, 450));
	}, ge = () => {
		u === "checklist" || u === "submitted" || u === "verified" || u === "rejected" ? i() : d("checklist");
	}, _e = n ? tp[n] : null, ve = r ?? _e?.description ?? "We couldn’t match one of your details. Check your information and try again.", be = () => {
		_e ? (_e.step === "document" ? (T(null), D(null), k(!1)) : _e.step === "personal" ? x(!1) : te(!1), d(_e.step)) : d("checklist");
	};
	if (u === "rejected") {
		let e = n === "personal", t = n === "document", r = n === "bank";
		return /* @__PURE__ */ (0, X.jsxs)("div", {
			className: "flex min-h-0 flex-1 flex-col",
			children: [
				/* @__PURE__ */ (0, X.jsx)(Zd, {
					title: "Identity verification",
					titleRef: f,
					onBack: i,
					onClose: a
				}),
				/* @__PURE__ */ (0, X.jsx)("div", {
					className: "cashier-push min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-5 pb-6",
					children: /* @__PURE__ */ (0, X.jsxs)("div", {
						className: "grid gap-5",
						children: [/* @__PURE__ */ (0, X.jsxs)("div", {
							className: "flex flex-col items-center text-center",
							children: [
								/* @__PURE__ */ (0, X.jsx)(kf, { tone: "error" }),
								/* @__PURE__ */ (0, X.jsx)("h2", {
									className: "type-title-3 mt-4 font-semibold",
									children: "We couldn’t verify your details"
								}),
								/* @__PURE__ */ (0, X.jsx)("p", {
									className: "type-subheadline mt-1.5 max-w-[32ch] text-pretty text-muted-foreground font-normal",
									children: ve
								})
							]
						}), /* @__PURE__ */ (0, X.jsxs)(Sf, { children: [
							/* @__PURE__ */ (0, X.jsx)($, {
								label: "Legal name",
								value: e ? "Action needed" : L || "Submitted",
								valueClassName: e ? "text-danger" : void 0
							}),
							/* @__PURE__ */ (0, X.jsx)($, {
								label: "PESEL",
								value: e ? "Action needed" : ie ? op(ie) : "Submitted",
								valueClassName: e ? "text-danger" : void 0
							}),
							/* @__PURE__ */ (0, X.jsx)($, {
								label: "Photo ID",
								value: t ? "Action needed" : ep[S],
								valueClassName: t ? "text-danger" : void 0
							}),
							/* @__PURE__ */ (0, X.jsx)($, {
								label: "Bank account",
								value: r ? "Action needed" : A ? `${A} · ${sp(M)}` : "Submitted",
								valueClassName: r ? "text-danger" : void 0
							})
						] })]
					})
				}),
				/* @__PURE__ */ (0, X.jsxs)("div", {
					className: "relative z-10 grid shrink-0 gap-2 border-t border-hairline bg-background/85 px-5 pb-6 pt-3 backdrop-blur-xl",
					children: [/* @__PURE__ */ (0, X.jsx)(ef, {
						onClick: be,
						children: _e?.ctaLabel ?? "Try again"
					}), c ? /* @__PURE__ */ (0, X.jsx)(tf, { onClick: () => c(n) }) : null]
				})
			]
		});
	}
	return u === "submitted" ? /* @__PURE__ */ (0, X.jsxs)("div", {
		className: "flex min-h-0 flex-1 flex-col",
		children: [
			/* @__PURE__ */ (0, X.jsx)(Zd, {
				title: "Identity verification",
				titleRef: f,
				onBack: i,
				onClose: a
			}),
			/* @__PURE__ */ (0, X.jsx)("div", {
				className: "cashier-push min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-5 pb-6",
				children: /* @__PURE__ */ (0, X.jsxs)("div", {
					className: "grid gap-5",
					children: [/* @__PURE__ */ (0, X.jsxs)("div", {
						className: "flex flex-col items-center text-center",
						children: [
							/* @__PURE__ */ (0, X.jsx)(kf, {
								tone: "warning",
								icon: ye
							}),
							/* @__PURE__ */ (0, X.jsx)("h2", {
								className: "type-title-3 mt-4 font-semibold",
								children: "Checking your details"
							}),
							/* @__PURE__ */ (0, X.jsx)("p", {
								className: "type-subheadline mt-1.5 max-w-[32ch] text-pretty text-muted-foreground font-normal",
								children: "This usually takes a few minutes. We’ll unlock withdrawals as soon as it’s done."
							})
						]
					}), /* @__PURE__ */ (0, X.jsxs)(Sf, { children: [
						/* @__PURE__ */ (0, X.jsx)($, {
							label: "Legal name",
							value: L || "Submitted"
						}),
						/* @__PURE__ */ (0, X.jsx)($, {
							label: "PESEL",
							value: ie ? op(ie) : "Submitted"
						}),
						/* @__PURE__ */ (0, X.jsx)($, {
							label: "Photo ID",
							value: ep[S]
						}),
						/* @__PURE__ */ (0, X.jsx)($, {
							label: "Bank account",
							value: A ? `${A} · ${sp(M)}` : "Submitted"
						})
					] })]
				})
			}),
			/* @__PURE__ */ (0, X.jsxs)("div", {
				className: "relative z-10 grid shrink-0 gap-2 border-t border-hairline bg-background/85 px-5 pb-6 pt-3 backdrop-blur-xl",
				children: [/* @__PURE__ */ (0, X.jsx)(ef, {
					loading: ne,
					loadingLabel: "Refreshing…",
					onClick: he,
					children: "Refresh status"
				}), /* @__PURE__ */ (0, X.jsx)(ef, {
					variant: "secondary",
					onClick: i,
					children: "Back to cashier"
				})]
			})
		]
	}) : u === "verified" ? /* @__PURE__ */ (0, X.jsxs)("div", {
		className: "flex min-h-0 flex-1 flex-col",
		children: [
			/* @__PURE__ */ (0, X.jsx)(Zd, {
				title: "Identity verification",
				titleRef: f,
				onClose: a ?? i
			}),
			/* @__PURE__ */ (0, X.jsx)("div", {
				className: "cashier-push min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-5 pb-6",
				children: /* @__PURE__ */ (0, X.jsxs)("div", {
					className: "grid gap-5",
					children: [/* @__PURE__ */ (0, X.jsxs)("div", {
						className: "flex flex-col items-center text-center",
						children: [
							/* @__PURE__ */ (0, X.jsx)(kf, { tone: "success" }),
							/* @__PURE__ */ (0, X.jsx)("h2", {
								className: "type-title-3 mt-4 font-semibold",
								children: "Identity verified"
							}),
							/* @__PURE__ */ (0, X.jsx)("p", {
								className: "type-subheadline mt-1.5 max-w-[32ch] text-pretty text-muted-foreground font-normal",
								children: "Your identity and Polish bank account are confirmed. You’re all set to withdraw."
							})
						]
					}), /* @__PURE__ */ (0, X.jsxs)(Sf, { children: [
						/* @__PURE__ */ (0, X.jsx)($, {
							label: "Personal details & PESEL",
							value: "Verified",
							valueClassName: "text-success"
						}),
						/* @__PURE__ */ (0, X.jsx)($, {
							label: "Photo ID",
							value: "Verified",
							valueClassName: "text-success"
						}),
						/* @__PURE__ */ (0, X.jsx)($, {
							label: "Polish bank account",
							value: "Verified",
							valueClassName: "text-success"
						})
					] })]
				})
			}),
			/* @__PURE__ */ (0, X.jsx)("div", {
				className: "relative z-10 shrink-0 border-t border-hairline bg-background/85 px-5 pb-6 pt-3 backdrop-blur-xl",
				children: /* @__PURE__ */ (0, X.jsx)(ef, {
					onClick: s,
					children: "Continue to withdraw"
				})
			})
		]
	}) : u === "personal" ? /* @__PURE__ */ (0, X.jsxs)("div", {
		className: "flex min-h-0 flex-1 flex-col",
		children: [
			/* @__PURE__ */ (0, X.jsx)(Zd, {
				title: "Personal details",
				titleRef: f,
				onBack: ge,
				onClose: a
			}),
			/* @__PURE__ */ (0, X.jsx)("div", {
				className: "cashier-push min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-5 pb-4",
				children: /* @__PURE__ */ (0, X.jsxs)("section", {
					className: "grid gap-2",
					"aria-label": "Personal details",
					children: [
						/* @__PURE__ */ (0, X.jsx)("h2", {
							"data-section-label": !0,
							className: "type-footnote font-medium text-muted-foreground",
							children: "Legal name & PESEL"
						}),
						/* @__PURE__ */ (0, X.jsxs)("div", {
							className: "overflow-hidden rounded-card border border-hairline bg-surface-1 dark:border-hairline-strong",
							children: [/* @__PURE__ */ (0, X.jsx)("div", {
								className: "border-b border-hairline dark:border-hairline",
								children: /* @__PURE__ */ (0, X.jsx)(Ad, {
									id: `${l}-name`,
									label: "Full legal name",
									clearable: !0,
									value: p,
									onChange: (e) => m(e.target.value),
									autoComplete: "name",
									error: v && !ae,
									"aria-invalid": v && !ae,
									grouped: !0,
									inputClassName: "h-14 rounded-t-[calc(var(--radius-control)-1px)] rounded-b-none"
								})
							}), /* @__PURE__ */ (0, X.jsx)(Ad, {
								id: `${l}-pesel`,
								label: "PESEL (11 digits)",
								clearable: !0,
								inputMode: "numeric",
								maxLength: 11,
								value: h,
								onChange: (e) => g(ip(e.target.value).slice(0, 11)),
								error: v && !oe,
								"aria-invalid": v && !oe,
								grouped: !0,
								inputClassName: "h-14 rounded-b-[calc(var(--radius-control)-1px)] rounded-t-none font-numeric tabular-nums"
							})]
						}),
						v && (!ae || !oe) ? /* @__PURE__ */ (0, X.jsx)("p", {
							role: "alert",
							className: "px-1 type-caption-1 text-danger",
							children: ae ? "Enter a valid 11-digit PESEL number." : "Enter your first and last legal name."
						}) : /* @__PURE__ */ (0, X.jsx)("p", {
							className: "px-1 type-caption-1 text-muted-foreground",
							children: "Enter your full name and 11-digit PESEL as shown on your ID. Required by Polish regulations."
						})
					]
				})
			}),
			/* @__PURE__ */ (0, X.jsx)("div", {
				className: "relative z-10 shrink-0 border-t border-hairline bg-background/85 px-5 pb-6 pt-3 backdrop-blur-xl",
				children: /* @__PURE__ */ (0, X.jsx)(ef, {
					onClick: z,
					children: "Save and continue"
				})
			})
		]
	}) : u === "document" ? /* @__PURE__ */ (0, X.jsxs)("div", {
		className: "flex min-h-0 flex-1 flex-col",
		children: [
			/* @__PURE__ */ (0, X.jsx)(Zd, {
				title: "Photo ID",
				titleRef: f,
				onBack: ge,
				onClose: a
			}),
			/* @__PURE__ */ (0, X.jsx)("div", {
				className: "cashier-push min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-5 pb-4",
				children: /* @__PURE__ */ (0, X.jsxs)("div", {
					className: "grid gap-4",
					children: [/* @__PURE__ */ (0, X.jsx)(bf, {
						id: `${l}-doc-type`,
						label: "Document type",
						surface: "page",
						sheetTitle: "Select document type",
						placeholder: "Select document type",
						value: S,
						options: np,
						onChange: (e) => {
							C(e), T(null), D(null);
						}
					}), S === "mobywatel" ? /* @__PURE__ */ (0, X.jsxs)("div", {
						className: Y("grid gap-4 rounded-card p-4 transition-colors", w ? "bg-surface-2 ring-1 ring-success/30" : "bg-surface-2"),
						children: [/* @__PURE__ */ (0, X.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [/* @__PURE__ */ (0, X.jsx)("span", {
								className: Y("flex size-10 shrink-0 items-center justify-center rounded-full", w ? "bg-success-surface text-success" : "bg-surface-3 text-foreground"),
								"aria-hidden": "true",
								children: w ? /* @__PURE__ */ (0, X.jsx)(ue, {
									className: "size-5",
									strokeWidth: 2.5
								}) : /* @__PURE__ */ (0, X.jsx)(Ze, { className: "size-5" })
							}), /* @__PURE__ */ (0, X.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, X.jsx)("p", {
									className: "type-callout text-foreground font-medium",
									children: w ? "mDowód confirmed" : "Verify with mObywatel"
								}), /* @__PURE__ */ (0, X.jsx)("p", {
									className: "type-footnote mt-0.5 text-muted-foreground font-normal",
									children: w ? "Digital ID verified via mObywatel app · Ready to continue." : "Scan the QR code in the mObywatel app to share your mDowód instantly — no document photos required."
								})]
							})]
						}), w ? null : /* @__PURE__ */ (0, X.jsx)(ef, {
							variant: "support",
							size: "sm",
							onClick: () => T("mDowód verified"),
							leadingIcon: /* @__PURE__ */ (0, X.jsx)(Ze, {
								className: "size-4 shrink-0",
								"aria-hidden": "true"
							}),
							children: "Open mObywatel app"
						})]
					}) : /* @__PURE__ */ (0, X.jsxs)("div", {
						className: "grid gap-3",
						children: [/* @__PURE__ */ (0, X.jsx)(up, {
							icon: S === "passport" ? se : Ne,
							label: S === "passport" ? "Photo page" : S === "residence-card" ? "Front of residence card" : "Front of ID",
							hint: "Clear photo showing your face and details",
							fileName: w,
							onSelectFile: T,
							onCapture: () => T(S === "passport" ? "passport-photo.jpg" : S === "residence-card" ? "karta-pobytu-front.jpg" : "id-front.jpg"),
							onClear: () => T(null)
						}), R ? /* @__PURE__ */ (0, X.jsx)(up, {
							icon: Ye,
							label: S === "residence-card" ? "Back of residence card" : "Back of ID",
							hint: "Include the full MRZ code at the bottom",
							fileName: E,
							onSelectFile: D,
							onCapture: () => D(S === "residence-card" ? "karta-pobytu-back.jpg" : "id-back.jpg"),
							onClear: () => D(null)
						}) : null]
					})]
				})
			}),
			/* @__PURE__ */ (0, X.jsx)("div", {
				className: "relative z-10 shrink-0 border-t border-hairline bg-background/85 px-5 pb-6 pt-3 backdrop-blur-xl",
				children: /* @__PURE__ */ (0, X.jsx)(ef, {
					disabled: !ce,
					onClick: fe,
					children: "Save and continue"
				})
			})
		]
	}) : u === "bank" ? /* @__PURE__ */ (0, X.jsxs)("div", {
		className: "flex min-h-0 flex-1 flex-col",
		children: [
			/* @__PURE__ */ (0, X.jsx)(Zd, {
				title: "Bank account",
				titleRef: f,
				onBack: ge,
				onClose: a
			}),
			/* @__PURE__ */ (0, X.jsx)("div", {
				className: "cashier-push min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-5 pb-4",
				children: /* @__PURE__ */ (0, X.jsxs)("section", {
					className: "grid gap-2",
					"aria-label": "Bank account",
					children: [
						/* @__PURE__ */ (0, X.jsx)("h3", {
							"data-section-label": !0,
							className: "type-footnote font-medium text-muted-foreground",
							children: "Polish bank account"
						}),
						/* @__PURE__ */ (0, X.jsxs)(hf, {
							className: "gap-2",
							children: [/* @__PURE__ */ (0, X.jsx)(bf, {
								id: `${l}-bank`,
								label: "Polish bank account",
								hideLabel: !0,
								borderless: !0,
								sheetTitle: "Choose your bank",
								placeholder: "Choose your bank",
								value: A,
								options: rp,
								error: P && !A,
								onChange: j
							}), /* @__PURE__ */ (0, X.jsx)(Ad, {
								id: `${l}-iban`,
								label: "Polish IBAN (PL + 26 digits)",
								flat: !0,
								value: M,
								maxLength: 28,
								onChange: (e) => N(ap(e.target.value)),
								error: P && !le,
								"aria-invalid": P && !le,
								inputClassName: "font-numeric uppercase tabular-nums"
							})]
						}),
						P && !de ? /* @__PURE__ */ (0, X.jsx)("p", {
							role: "alert",
							className: "px-1 type-caption-1 text-danger",
							children: A ? "Enter a valid 28-character Polish IBAN starting with PL." : "Select your Polish bank."
						}) : /* @__PURE__ */ (0, X.jsx)("p", {
							className: "px-1 type-caption-1 text-muted-foreground",
							children: "The account must be in your name. We’ll send withdrawals only to this IBAN."
						})
					]
				})
			}),
			/* @__PURE__ */ (0, X.jsx)("div", {
				className: "relative z-10 shrink-0 border-t border-hairline bg-background/85 px-5 pb-6 pt-3 backdrop-blur-xl",
				children: /* @__PURE__ */ (0, X.jsx)(ef, {
					onClick: pe,
					children: "Save and continue"
				})
			})
		]
	}) : /* @__PURE__ */ (0, X.jsxs)("div", {
		className: "flex min-h-0 flex-1 flex-col",
		children: [
			/* @__PURE__ */ (0, X.jsx)(Zd, {
				title: "Verify your identity",
				titleRef: f,
				onBack: ge,
				onClose: a
			}),
			/* @__PURE__ */ (0, X.jsx)("div", {
				className: "cashier-push min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-5 pb-4",
				children: /* @__PURE__ */ (0, X.jsxs)("section", {
					"aria-labelledby": `${l}-steps-title`,
					className: "grid gap-2",
					children: [
						/* @__PURE__ */ (0, X.jsx)("h2", {
							id: `${l}-steps-title`,
							"data-section-label": !0,
							className: "type-footnote font-medium text-muted-foreground",
							children: "Verification steps"
						}),
						/* @__PURE__ */ (0, X.jsxs)("div", {
							role: "group",
							"aria-labelledby": `${l}-steps-title`,
							className: "grid min-w-0 gap-2",
							children: [
								/* @__PURE__ */ (0, X.jsx)(lp, {
									done: b,
									icon: at,
									title: "Personal details & PESEL",
									subtitle: b ? `${L} · ${op(ie)}` : "Legal name and 11-digit PESEL",
									onClick: () => d("personal")
								}),
								/* @__PURE__ */ (0, X.jsx)(lp, {
									done: O,
									icon: Ne,
									title: "Photo ID",
									subtitle: O ? S === "mobywatel" ? "mObywatel (mDowód) · Verified" : S === "passport" ? "Passport · Photo added" : `${ep[S]} · Front & back added` : "Polish ID, mObywatel, passport",
									onClick: () => d("document")
								}),
								/* @__PURE__ */ (0, X.jsx)(lp, {
									done: ee,
									icon: Le,
									title: "Polish bank account",
									subtitle: ee ? `${A} · ${sp(M)}` : "Your own PL IBAN for payouts",
									onClick: () => d("bank")
								})
							]
						}),
						/* @__PURE__ */ (0, X.jsx)("p", {
							className: "px-1 type-caption-1 text-muted-foreground",
							children: "Polish regulations require these checks before your first withdrawal. Your details are encrypted and used only for verification."
						})
					]
				})
			}),
			/* @__PURE__ */ (0, X.jsx)("div", {
				className: "shrink-0 border-t border-hairline bg-background/80 px-5 pb-6 pt-3 backdrop-blur-xl",
				children: /* @__PURE__ */ (0, X.jsx)(ef, {
					onClick: me,
					children: re ? "Submit verification" : "Continue"
				})
			})
		]
	});
}
// src/lib/currency.ts
var fp = "pl-PL";
function pp(e, t) {
	return Gd(e, t, fp);
}
// src/components/bonus-offer.tsx
var mp = {
	id: "welcome-100",
	title: "100% welcome bonus",
	kind: "welcome",
	matchPercent: 100,
	cap: 500,
	currency: "PLN",
	wageringMultiplier: 3,
	wageringBasis: "bonus",
	minDeposit: 50,
	maxBet: 200,
	maxCashout: null,
	expiryDays: 14,
	minOdds: "1.75+",
	gameWeightsNote: "Applies to sports bets with min. odds 1.75.",
	excludedGamesNote: "Cashed-out and void bets do not count."
};
function hp(e, t, n) {
	return e.wageringBasis === "bonus" ? t * e.wageringMultiplier : (t + n) * e.wageringMultiplier;
}
function gp(e, t) {
	return new Intl.NumberFormat("pl-PL", {
		style: "currency",
		currency: t,
		currencyDisplay: "code",
		minimumFractionDigits: 0,
		maximumFractionDigits: 0
	}).format(e);
}
function _p(e, t) {
	return !Number.isFinite(t) || t < e.minDeposit ? 0 : e.kind === "freebet" ? e.cap : Math.min(e.cap, Math.floor(t * e.matchPercent / 100));
}
function vp({ offer: e = mp, optedIn: t, initialOptedIn: n = !1, active: r, depositAmount: i, icon: a = "present", variant: o = "default", onOptInChange: s, onTerms: c }) {
	let [l, u] = (0, _.useState)(n), [d, f] = (0, _.useState)(!1), [p, m] = (0, _.useState)(() => {
		if (!e.countdown) return null;
		let [t, n] = e.countdown.split(":").map(Number);
		return Number.isFinite(t) && Number.isFinite(n) ? t * 60 + n : null;
	}), h = p === null ? e.countdown : `${String(Math.floor(p / 60)).padStart(2, "0")}:${String(p % 60).padStart(2, "0")}`, g = t ?? l, v = (e) => {
		t === void 0 && u(e), s?.(e);
	}, y = i !== void 0 && !r, b = !!e.lockedReason && !r, x = y && !b ? _p(e, i) : 0, S = y && !b && i < e.minDeposit ? Math.ceil(e.minDeposit - i) : 0, C = e.kind === "freebet", w = e.title ?? `${e.matchPercent}% first deposit bonus`, T = r ? hp(e, r.bonusAmount, r.depositAmount) : 0, E = r ? Math.max(0, T - r.contributed) : 0, D = r && T > 0 ? Math.min(100, r.contributed / T * 100) : 0, O = !b && (g || !!r), k = !!h && O && !r, A = p !== null && p > 0;
	(0, _.useEffect)(() => {
		if (!O || r || !A) return;
		let e = window.setInterval(() => {
			m((e) => e !== null && e > 0 ? e - 1 : e);
		}, 1e3);
		return () => window.clearInterval(e);
	}, [
		O,
		r,
		A
	]);
	let j = !y && !b && O && _p(e, e.minDeposit) >= e.cap, M = (() => {
		if (r) return pp(r.bonusAmount, e.currency);
		if (O && (x > 0 || j)) {
			let t = x > 0 ? x : e.cap, n = C ? `+${gp(t, e.currency)} Freebet` : `+${gp(t, e.currency)}`;
			return e.freeSpins ? `${n} + ${e.freeSpins} Spins` : n;
		}
		if (y && O && S > 0) return null;
		let t = C ? `+${gp(e.cap, e.currency)} Freebet` : `Up to ${gp(e.cap, e.currency)}`;
		return e.freeSpins ? `${t} + ${e.freeSpins} Spins` : t;
	})(), N = !!r || O && (x > 0 || j), P = (() => {
		if (b) return /* @__PURE__ */ (0, X.jsx)("span", {
			className: "inline-flex flex-wrap items-center gap-1.5",
			children: M
		});
		if (r) return /* @__PURE__ */ (0, X.jsxs)("span", {
			className: "inline-flex items-center gap-1.5",
			children: [/* @__PURE__ */ (0, X.jsx)("span", { children: "Active" }), /* @__PURE__ */ (0, X.jsxs)("span", {
				className: "font-semibold text-success",
				children: ["+", M]
			})]
		});
		if (O && x > 0) return /* @__PURE__ */ (0, X.jsxs)("span", {
			className: "inline-flex flex-wrap items-center gap-1.5",
			children: [e.previousHeadline ? /* @__PURE__ */ (0, X.jsx)("span", {
				className: "type-footnote text-text-tertiary line-through",
				children: e.previousHeadline
			}) : !C && o === "default" ? /* @__PURE__ */ (0, X.jsxs)("span", { children: ["Play with ", gp(i + x, e.currency)] }) : null, /* @__PURE__ */ (0, X.jsx)("span", {
				className: "font-semibold text-success",
				children: M
			})]
		});
		if (y && O && S > 0) return `Add ${gp(S, e.currency)} more to unlock`;
		if (!y && !e.previousHeadline) {
			let t = C ? `+${gp(e.cap, e.currency)} Freebet` : `Up to ${gp(e.cap, e.currency)}`;
			return /* @__PURE__ */ (0, X.jsx)("span", { children: e.freeSpins ? `${t} + ${e.freeSpins} Spins` : t });
		}
		return /* @__PURE__ */ (0, X.jsxs)("span", {
			className: "inline-flex flex-wrap items-center gap-1.5",
			children: [e.previousHeadline ? /* @__PURE__ */ (0, X.jsx)("span", {
				className: "type-footnote text-text-tertiary line-through",
				children: e.previousHeadline
			}) : null, M ? /* @__PURE__ */ (0, X.jsx)("span", {
				className: Y(N && "font-semibold text-success"),
				children: M
			}) : null]
		});
	})();
	return /* @__PURE__ */ (0, X.jsxs)("section", {
		"aria-labelledby": `bonus-title-${e.id}`,
		className: Y("relative", k && "pt-2"),
		children: [k ? /* @__PURE__ */ (0, X.jsxs)("div", {
			"aria-label": `Offer ends in ${h}`,
			className: "pointer-events-none absolute right-3 top-0 z-10 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-warning-solid py-0.5 pl-2.5 pr-0.5 type-caption-2 font-semibold text-white shadow-[var(--shadow-soft)] tabular-nums",
			children: [/* @__PURE__ */ (0, X.jsx)("span", { children: h }), /* @__PURE__ */ (0, X.jsx)("span", {
				"aria-hidden": "true",
				className: "inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-white text-warning-solid",
				children: /* @__PURE__ */ (0, X.jsx)(dt, { className: "size-2.5 fill-current" })
			})]
		}) : null, /* @__PURE__ */ (0, X.jsxs)("div", {
			className: Y("overflow-hidden rounded-card transition-colors duration-150", b ? "bg-surface-2" : O ? "bg-bonus-card-bg" : "bg-surface-2"),
			children: [
				/* @__PURE__ */ (0, X.jsxs)("div", {
					className: Y("flex items-center justify-between gap-2.5 px-4", o === "default" && !e.countdown ? "py-3" : "py-2.5"),
					children: [/* @__PURE__ */ (0, X.jsxs)("div", {
						className: "flex min-w-0 items-center gap-2.5",
						children: [b ? /* @__PURE__ */ (0, X.jsx)(If, {
							tone: "muted",
							icon: "lock",
							size: o === "default" ? "lg" : "md"
						}) : a === "present" && e.countdown ? /* @__PURE__ */ (0, X.jsx)(If, {
							tone: O ? "active" : "muted",
							icon: "zap",
							size: "md"
						}) : a === "present" ? /* @__PURE__ */ (0, X.jsx)(If, {
							tone: O ? "active" : "muted",
							size: o === "default" ? "lg" : "md"
						}) : /* @__PURE__ */ (0, X.jsx)(If, {
							tone: O ? "active" : "muted",
							icon: "sparkles",
							size: o === "default" ? "lg" : "md"
						}), /* @__PURE__ */ (0, X.jsxs)("div", {
							className: "grid min-w-0 gap-0.5",
							children: [/* @__PURE__ */ (0, X.jsx)("h2", {
								id: `bonus-title-${e.id}`,
								className: "type-subheadline text-foreground font-semibold",
								children: w
							}), /* @__PURE__ */ (0, X.jsx)("div", {
								className: "type-footnote text-muted-foreground tabular-nums",
								children: P
							})]
						})]
					}), r ? /* @__PURE__ */ (0, X.jsxs)("span", {
						className: "inline-flex shrink-0 items-center rounded-md bg-success-surface px-2 py-0.5 type-caption-1 font-semibold text-success tabular-nums",
						children: [Math.round(D), "%"]
					}) : b ? /* @__PURE__ */ (0, X.jsx)("span", {
						className: "inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-3 text-muted-foreground",
						"aria-label": "Offer locked",
						children: /* @__PURE__ */ (0, X.jsx)(Ve, {
							className: "size-3.5",
							"aria-hidden": "true"
						})
					}) : /* @__PURE__ */ (0, X.jsx)(mf, {
						checked: g,
						onCheckedChange: v,
						"aria-label": `Include ${w}`,
						className: "shrink-0"
					})]
				}),
				r && /* @__PURE__ */ (0, X.jsxs)("div", {
					className: "grid gap-2 border-t border-hairline px-4 py-3",
					children: [
						/* @__PURE__ */ (0, X.jsxs)("div", {
							className: "flex items-baseline justify-between gap-3",
							children: [/* @__PURE__ */ (0, X.jsxs)("p", {
								className: "flex items-center gap-1.5 type-caption-1 text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, X.jsx)(ye, {
										className: "size-3.5 shrink-0",
										"aria-hidden": "true"
									}),
									"Ends ",
									r.expiresAt
								]
							}), /* @__PURE__ */ (0, X.jsxs)("p", {
								className: "type-caption-1 text-muted-foreground tabular-nums",
								children: [/* @__PURE__ */ (0, X.jsx)("span", {
									className: "font-semibold text-foreground",
									children: pp(E, e.currency)
								}), " left"]
							})]
						}),
						/* @__PURE__ */ (0, X.jsx)("div", {
							role: "progressbar",
							"aria-valuenow": Math.round(D),
							"aria-valuemin": 0,
							"aria-valuemax": 100,
							className: "h-1.5 overflow-hidden rounded-full bg-bonus-progress-track",
							children: /* @__PURE__ */ (0, X.jsx)("div", {
								className: "h-full rounded-full bg-primary transition-[width] duration-300",
								style: { width: `${D}%` }
							})
						}),
						/* @__PURE__ */ (0, X.jsxs)("p", {
							className: "type-caption-1 text-muted-foreground tabular-nums",
							children: [
								"Total requirement: ",
								pp(T, e.currency),
								" (",
								e.wageringBasis === "bonus" ? "bonus" : "bonus + deposit",
								" ×",
								" ",
								e.wageringMultiplier,
								")"
							]
						})
					]
				}),
				o === "mini" ? null : /* @__PURE__ */ (0, X.jsxs)("div", {
					className: Y("flex items-center justify-between gap-3 border-t pl-4 pr-[14px] py-2 type-caption-1 tabular-nums transition-colors", O ? "border-bonus-footer-border text-bonus-footer-text" : "border-hairline text-muted-foreground"),
					children: [/* @__PURE__ */ (0, X.jsx)("span", {
						className: "truncate",
						children: r ? `Wagering ${e.wageringMultiplier}× ${e.wageringBasis === "bonus" ? "bonus" : "bonus + deposit"}` : b ? e.lockedReason : C ? `Min ${gp(e.minDeposit, e.currency)}${e.minOdds ? ` · Odds ${e.minOdds}` : ""} · ${e.expiryDays} days` : `Min ${gp(e.minDeposit, e.currency)} · ${e.wageringMultiplier}× wagering · ${e.expiryDays} days`
					}), /* @__PURE__ */ (0, X.jsx)("div", {
						className: "flex shrink-0 items-center gap-3",
						children: /* @__PURE__ */ (0, X.jsx)(af, {
							tone: "ink",
							size: "sm",
							direction: "down",
							rotated: d,
							"aria-expanded": d,
							onClick: () => f((e) => !e),
							className: O ? void 0 : "text-muted-foreground",
							children: "Terms"
						})
					})]
				}),
				d && /* @__PURE__ */ (0, X.jsxs)("div", {
					className: "type-caption-1 grid gap-2.5 border-t border-hairline bg-bonus-terms-bg px-4 py-3 text-muted-foreground font-normal",
					children: [
						/* @__PURE__ */ (0, X.jsxs)("div", {
							className: "grid gap-0.5",
							children: [/* @__PURE__ */ (0, X.jsx)("p", {
								className: "type-caption-2 font-semibold uppercase text-foreground",
								children: "When available"
							}), /* @__PURE__ */ (0, X.jsx)("p", { children: e.availabilityNote ?? (C ? `Qualifying deposit of ${pp(e.minDeposit, e.currency)}+ awards a ${pp(e.cap, e.currency)} Freebet.` : `Available on your ${e.kind === "reload" ? "qualifying" : "first"} deposit of ${pp(e.minDeposit, e.currency)}+. ${e.matchPercent}% match up to ${pp(e.cap, e.currency)}${e.freeSpins ? ` plus ${e.freeSpins} Free Spins` : ""}.`) })]
						}),
						/* @__PURE__ */ (0, X.jsxs)("div", {
							className: "grid gap-0.5",
							children: [/* @__PURE__ */ (0, X.jsx)("p", {
								className: "type-caption-2 font-semibold uppercase text-foreground",
								children: "Wagering & rules"
							}), /* @__PURE__ */ (0, X.jsx)("p", { children: C ? `No rollover on winnings${e.minOdds ? ` · Min. odds ${e.minOdds}` : ""}. ${e.gameWeightsNote ?? ""} ${e.excludedGamesNote ?? ""}` : `${e.wageringMultiplier}× ${e.wageringBasis === "bonus" ? "bonus amount" : "bonus + deposit"}${e.minOdds ? ` at min. odds ${e.minOdds}` : ""}. ${e.gameWeightsNote ?? ""} ${e.excludedGamesNote ?? ""}` })]
						}),
						/* @__PURE__ */ (0, X.jsxs)("div", {
							className: "grid gap-0.5",
							children: [/* @__PURE__ */ (0, X.jsx)("p", {
								className: "type-caption-2 font-semibold uppercase text-foreground",
								children: "Limits & expiry"
							}), /* @__PURE__ */ (0, X.jsxs)("p", { children: [
								"Max stake ",
								pp(e.maxBet, e.currency),
								" while wagering",
								e.maxCashout === null ? "" : ` · Max cashout ${pp(e.maxCashout, e.currency)}`,
								` · Valid for ${e.expiryDays} days.`
							] })]
						}),
						/* @__PURE__ */ (0, X.jsxs)("p", {
							className: "flex items-start gap-2 pt-0.5",
							children: [/* @__PURE__ */ (0, X.jsx)(Fe, {
								className: "mt-0.5 size-3.5 shrink-0",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, X.jsxs)("span", { children: [
								"Bonus funds are not cash.",
								" ",
								/* @__PURE__ */ (0, X.jsx)("button", {
									type: "button",
									onClick: c,
									className: "font-semibold text-bonus-terms-text hover:text-accent-hover",
									children: "Full bonus terms"
								})
							] })]
						})
					]
				})
			]
		})]
	});
}
// src/App.tsx
var yp = 12e4, bp = [{
	id: "card-visa-4242",
	brand: "Visa",
	last4: "4242",
	expiry: "08/29",
	holder: "Anna Kowalska",
	issuer: "mBank",
	lastUsed: !0
}, {
	id: "card-mc-8814",
	brand: "Mastercard",
	last4: "8814",
	expiry: "11/28",
	holder: "Anna Kowalska",
	issuer: "PKO BP"
}], xp = [{
	id: "card-visa-9120",
	brand: "Visa",
	last4: "9120",
	expiry: "12/28",
	holder: "Anna Kowalska",
	issuer: "ING",
	verified: !0
}], Sp = {
	number: "",
	expiry: "",
	cvc: "",
	holder: ""
}, Cp = [
	50,
	100,
	250,
	500,
	1e3,
	2500,
	5e3
];
function wp(e, t, n = 4) {
	return Cp.filter((n) => n >= e && n <= t).slice(0, n);
}
var Tp = 100, Ep = 5e4, Dp = {
	PL: "Poland",
	DE: "Germany"
}, Op = [
	"blik",
	"p24",
	"card",
	"bank-transfer"
], kp = /* @__PURE__ */ new Set([
	"blik",
	"p24",
	"card",
	"applepay",
	"googlepay",
	"trustly",
	"paysafecard",
	"bank-transfer"
]), Ap = {
	blik: {
		min: 100,
		max: 1e4
	},
	p24: {
		min: 100,
		max: 5e4
	},
	card: {
		min: 100,
		max: 2e4
	},
	applepay: {
		min: 100,
		max: 1e4
	},
	googlepay: {
		min: 100,
		max: 1e4
	},
	trustly: {
		min: 100,
		max: 5e4
	},
	paysafecard: {
		min: 100,
		max: 4e3
	},
	"bank-transfer": {
		min: 100,
		max: 5e4
	}
}, jp = {
	blik: "Pay with your bank app",
	p24: "Pay by bank",
	card: "Visa or Mastercard",
	applepay: "Express pay",
	googlepay: "Express pay",
	trustly: "Instant bank",
	paysafecard: "Prepaid voucher",
	"bank-transfer": "1–2 business days"
}, Mp = {
	"bank-transfer": .02,
	sepa: .02,
	card: .03,
	blik: 0,
	p24: .02,
	trustly: .02,
	paysafecard: 0,
	applepay: 0,
	googlepay: 0,
	revolut: 0,
	skrill: .025,
	neteller: .025,
	"express-elixir": 0
};
function Np(e, t, n) {
	return e ? e.minAmount !== void 0 && e.maxAmount !== void 0 ? {
		min: e.minAmount,
		max: e.maxAmount
	} : n === "pl-licensed" ? t === "deposit" && Ap[e.id] ? Ap[e.id] : {
		min: 100,
		max: e.id === "bank-transfer" ? 1e5 : 5e4
	} : {
		min: 100,
		max: 5e3
	} : {
		min: Tp,
		max: Ep
	};
}
function Pp(e, t, n) {
	if (e) return n === "pl-licensed" ? 0 : t === "withdrawal" && e.feeRate !== void 0 ? e.feeRate : Mp[e.id];
}
var Fp = [
	"blik",
	"bank-transfer",
	"p24",
	"trustly",
	"paysafecard"
], Ip = [
	"PKO Bank Polski",
	"mBank",
	"ING",
	"Bank Pekao",
	"Santander",
	"Other bank"
], Lp = [
	"PKO Bank Polski",
	"mBank",
	"ING Bank Śląski",
	"Bank Pekao",
	"Santander Bank Polska",
	"Millennium Bank",
	"Alior Bank",
	"BNP Paribas",
	"Credit Agricole",
	"Other bank"
], Rp = {
	Card: "card",
	"Bank transfer": "bank-transfer",
	"SEPA transfer": "sepa",
	BLIK: "blik",
	Przelewy24: "bank-transfer",
	Trustly: "bank-transfer",
	Paysafecard: "bank-transfer",
	"Apple Pay": "card",
	"Google Pay": "card",
	Revolut: "revolut",
	Skrill: "skrill",
	Neteller: "neteller"
};
function zp(e, t, n = "PLN", r = Tp, i = Ep, a) {
	let o = Rd(n), s = 10 ** o;
	if (!RegExp(`^\\d+(?:[.,]\\d{0,${o}})?$`).test(e)) return null;
	let c = Math.round(Number(e.replace(",", ".")) * s);
	if (c < r * s || c > i * s) return null;
	let l = a === void 0 ? Mp[t.id] : a;
	return {
		deposit: c / s,
		fee: l === void 0 ? null : Math.round(c * l) / s
	};
}
var Bp = (e) => e.replace(/\D/g, ""), Vp = (e) => Bp(e).slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 "), Hp = (e) => e.replace(/[^A-Za-z0-9]/g, "").toUpperCase().slice(0, 34).replace(/(.{4})/g, "$1 ").trim(), Up = (e) => {
	let t = Bp(e).slice(0, 4);
	return t.length > 2 ? `${t.slice(0, 2)}/${t.slice(2)}` : t;
}, Wp = (e, t = "en-GB") => new Intl.DateTimeFormat(t, {
	day: "numeric",
	month: "short",
	year: "numeric",
	hour: "2-digit",
	minute: "2-digit",
	timeZoneName: "short"
}).format(new Date(e)), Gp = (e) => {
	if (e.transaction.status === "success") return "completed";
	if (e.transaction.status === "pending" || e.transaction.status === "unknown") return "pending";
	let t = e.transaction.status;
	return t === "failed" || t === "canceled" || t === "expired" ? "failed" : null;
}, Kp = (e) => {
	let t = new Date(e), n = /* @__PURE__ */ new Date(), r = (e, t) => e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate(), i = new Intl.DateTimeFormat("en-GB", {
		hour: "2-digit",
		minute: "2-digit"
	}).format(t);
	if (r(t, n)) return `Today, ${i}`;
	let a = new Date(n);
	if (a.setDate(n.getDate() - 1), r(t, a)) return `Yesterday, ${i}`;
	let o = {
		day: "numeric",
		month: "short"
	};
	return t.getFullYear() !== n.getFullYear() && (o.year = "numeric"), `${new Intl.DateTimeFormat("en-GB", o).format(t)}, ${i}`;
}, qp = (e) => new Intl.DateTimeFormat("en-GB", {
	month: "long",
	year: "numeric"
}).format(new Date(e));
function Jp(e) {
	let t = e.transaction, n = [
		...tm.fiat,
		...rm,
		...nm
	].find((e) => e.name === t.method)?.flow;
	return t.direction === "withdrawal" ? /* @__PURE__ */ (0, X.jsx)(Om, {
		status: t.status,
		flow: n,
		cancelable: t.cancelable,
		destination: t.destination,
		eta: t.eta,
		declineReason: t.declineReason
	}) : /* @__PURE__ */ (0, X.jsx)(Hu, {
		kind: "fiat",
		status: t.status,
		method: t.method,
		flow: n,
		declineReason: t.declineReason,
		chargeState: t.chargeState,
		delayed: t.delayed
	});
}
function Yp({ item: e }) {
	let t = e.transaction, n = t.direction === "withdrawal", r = t.status === "failed" || t.status === "canceled" || t.status === "expired", i = !n && r && t.chargeState === "not_charged";
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		className: "grid gap-3",
		children: [Jp(e), /* @__PURE__ */ (0, X.jsxs)(Sf, {
			variant: "bare",
			children: [
				i && /* @__PURE__ */ (0, X.jsx)($, {
					label: "Charged",
					value: pp(0, t.currency)
				}),
				t.destination && /* @__PURE__ */ (0, X.jsx)($, {
					label: n ? "Destination" : "Details",
					value: t.destination
				}),
				t.fee !== null && !r && /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)($, {
					label: "Fee",
					value: t.fee === 0 ? "No fee" : pp(t.fee, t.currency)
				}), /* @__PURE__ */ (0, X.jsx)($, {
					label: n ? t.status === "success" ? "Total withdrawn" : "Total deducted" : t.status === "success" ? "Total paid" : "Total to pay",
					value: pp(t.amount + t.fee, t.currency),
					emphasis: !0
				})] }),
				/* @__PURE__ */ (0, X.jsx)($, {
					label: "Transaction ID",
					value: /* @__PURE__ */ (0, X.jsx)(Dm, {
						inline: !0,
						reference: t.reference,
						copy: Bu["en-GB"]
					})
				})
			]
		})]
	});
}
function Xp({ item: e, expanded: t, onToggle: n, onViewStatus: r, onContactSupport: i, onCancel: a, onCheckCancel: o }) {
	let s = e.transaction, c = s.direction === "withdrawal", l = s.method, u = pp(s.amount, s.currency), d = c ? `\u2212${u}` : `+${u}`, f = s.status, p = f === "pending" || f === "unknown", m = f === "failed" || f === "canceled" || f === "expired", h = f === "success", g = f === "failed" || f === "pending" || f === "unknown", _ = p ? s : null, v = !!(_ && _.status === "pending" && _.cancelable === !0 && a && o), y = f === "failed" ? "Failed" : f === "canceled" ? "Canceled" : f === "expired" ? "Expired" : null, b = f === "failed" ? "text-danger" : "text-muted-foreground", x = [
		...tm.fiat,
		...rm,
		...nm
	].find((e) => e.name === s.method), S = x?.flow, C = x?.id === "card" || S === "card", w = s.destination, T = c && w ? `Withdrawal · ${w}` : C ? w ?? "Visa •••• 4242" : l;
	if (p) {
		let s = c ? v ? "In review" : "Processing" : f === "unknown" ? "Checking status" : _?.delayed ? "Taking longer" : "Awaiting approval";
		return /* @__PURE__ */ (0, X.jsx)("li", { children: /* @__PURE__ */ (0, X.jsx)(Em, {
			mode: "home",
			title: c ? `Withdrawal · ${_?.destination ?? _?.method}` : `${_?.method} deposit`,
			subtitle: Kp(_?.createdAt ?? e.createdAt),
			amountText: c ? `\u2212${u}` : u,
			statusLabel: /* @__PURE__ */ (0, X.jsx)("span", {
				className: "type-caption-1 font-semibold text-warning-solid",
				children: s
			}),
			ringTone: "warning",
			expanded: t,
			onExpandChange: n,
			reference: _?.reference,
			cancelable: v,
			direction: c ? "withdrawal" : "deposit",
			amountLabel: u,
			destinationLabel: _?.destination ?? _?.method,
			onOpenFull: _ && !c ? () => r(_) : void 0,
			onCheckCancel: _ && o ? () => o(_) : void 0,
			onCancel: _ && a ? () => a(_) : void 0,
			onContactSupport: g && i ? () => i(e) : void 0,
			timeline: Jp(e)
		}) });
	}
	return /* @__PURE__ */ (0, X.jsx)("li", { children: /* @__PURE__ */ (0, X.jsxs)(md, {
		open: t,
		onOpenChange: n,
		children: [/* @__PURE__ */ (0, X.jsxs)(hd, {
			className: "group flex w-full items-center gap-3 rounded-card bg-surface-2 px-4 py-3 text-left transition-[background-color] duration-150 hover:bg-surface-3/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:bg-surface-3",
			children: [
				/* @__PURE__ */ (0, X.jsx)("span", {
					className: "flex h-9 w-11 shrink-0 items-center justify-center [&>span]:w-11",
					"aria-hidden": "true",
					children: x && !C ? /* @__PURE__ */ (0, X.jsx)(om, { method: x }) : /* @__PURE__ */ (0, X.jsx)(vf, { children: w?.toLowerCase().includes("master") ? /* @__PURE__ */ (0, X.jsx)(Kf, { className: "h-[14px] w-auto shrink-0" }) : /* @__PURE__ */ (0, X.jsx)(Gf, { className: "h-[11px] w-auto shrink-0" }) })
				}),
				/* @__PURE__ */ (0, X.jsxs)("span", {
					className: "grid min-w-0 flex-1 gap-0.5",
					children: [/* @__PURE__ */ (0, X.jsx)("span", {
						className: "type-subheadline truncate font-semibold text-foreground",
						children: T
					}), /* @__PURE__ */ (0, X.jsx)("span", {
						className: "type-caption-1 truncate font-normal text-muted-foreground",
						children: Kp(e.createdAt)
					})]
				}),
				/* @__PURE__ */ (0, X.jsxs)("span", {
					className: "flex shrink-0 flex-col items-end gap-0.5",
					children: [/* @__PURE__ */ (0, X.jsx)("span", {
						className: Y("tabular-nums", m ? "text-text-tertiary" : h && !c ? "text-success" : "text-foreground"),
						children: /* @__PURE__ */ (0, X.jsx)(of, {
							value: m ? u : d,
							size: "inline",
							inheritColor: !0
						})
					}), y ? /* @__PURE__ */ (0, X.jsx)("span", {
						className: Y("type-caption-1 font-medium tabular-nums", b),
						children: y
					}) : null]
				}),
				/* @__PURE__ */ (0, X.jsx)("span", {
					className: "sr-only",
					children: t ? "Hide details" : "Show details"
				})
			]
		}), /* @__PURE__ */ (0, X.jsx)(gd, { children: /* @__PURE__ */ (0, X.jsxs)("div", {
			className: "mb-1 mt-1 grid gap-3 rounded-card bg-surface-2 px-4 py-3",
			children: [/* @__PURE__ */ (0, X.jsx)(Yp, { item: e }), g && i && /* @__PURE__ */ (0, X.jsx)(tf, {
				variant: "secondary",
				size: "sm",
				onClick: () => i(e)
			})]
		}) })]
	}) });
}
function Zp({ onChoosePaymentMethod: e }) {
	return /* @__PURE__ */ (0, X.jsx)("div", {
		className: "my-auto w-full py-2",
		children: /* @__PURE__ */ (0, X.jsx)(jf, {
			icon: /* @__PURE__ */ (0, X.jsx)(qe, {
				className: "size-14 text-primary",
				"aria-hidden": "true"
			}),
			title: "No transactions yet",
			description: "Your deposits and withdrawals will appear here.",
			action: "Choose a payment method",
			onAction: e
		})
	});
}
function Qp({ transactions: e, historyState: t, onRetry: n, expandedId: r, onExpand: i, onViewStatus: a, onContactSupport: o, onChoosePaymentMethod: s, onCancelTransaction: c, onCheckCancelTransaction: l, initialFilter: u = "all" }) {
	let [d, f] = (0, _.useState)(u), [p, m] = (0, _.useState)(10), h = e.map((e) => ({
		kind: "fiat",
		transaction: e,
		createdAt: e.createdAt
	})).sort((e, t) => Date.parse(t.createdAt) - Date.parse(e.createdAt)), g = h.filter((e) => d === "all" || Gp(e) === d), v = g.slice(0, p), y = v.filter((e) => Gp(e) === "pending"), b = v.filter((e) => Gp(e) !== "pending"), x = [];
	for (let e of b) {
		let t = qp(e.createdAt), n = x[x.length - 1];
		n && n.label === t ? n.items.push(e) : x.push({
			label: t,
			items: [e]
		});
	}
	let S = [
		{
			id: "all",
			label: "All"
		},
		{
			id: "pending",
			label: "Pending"
		},
		{
			id: "completed",
			label: "Completed"
		},
		{
			id: "failed",
			label: "Failed"
		}
	];
	if (t === "loading") return /* @__PURE__ */ (0, X.jsxs)("section", {
		className: "grid gap-3",
		"aria-label": "Transaction history",
		children: [/* @__PURE__ */ (0, X.jsx)("p", {
			role: "status",
			className: "sr-only",
			children: "Loading transactions"
		}), /* @__PURE__ */ (0, X.jsx)(Mf, { rows: 3 })]
	});
	if (t === "error") return /* @__PURE__ */ (0, X.jsx)("section", {
		"aria-label": "Transaction history",
		className: "my-auto w-full py-2",
		children: /* @__PURE__ */ (0, X.jsx)(jf, {
			icon: /* @__PURE__ */ (0, X.jsx)(_e, {
				className: "size-14 text-danger",
				"aria-hidden": "true"
			}),
			title: "We couldn't load your transactions",
			description: "Check your connection and try again.",
			action: "Try again",
			onAction: n,
			tone: "error"
		})
	});
	if (h.length === 0) return /* @__PURE__ */ (0, X.jsx)(Zp, { onChoosePaymentMethod: s });
	let C = (e) => /* @__PURE__ */ (0, X.jsx)(Xp, {
		item: e,
		expanded: r === e.transaction.id,
		onToggle: (t) => i(t ? e.transaction.id : null),
		onViewStatus: a,
		onContactSupport: o,
		onCancel: c,
		onCheckCancel: l
	}, e.transaction.id);
	return /* @__PURE__ */ (0, X.jsxs)("section", {
		className: "flex min-h-full flex-col gap-5",
		"aria-label": "Transaction history",
		children: [/* @__PURE__ */ (0, X.jsx)("div", {
			role: "group",
			"aria-label": "Filter transactions",
			className: "flex flex-wrap gap-2",
			children: S.map((e) => {
				let t = d === e.id;
				return /* @__PURE__ */ (0, X.jsx)("button", {
					type: "button",
					"aria-pressed": t,
					onClick: () => {
						f(e.id), m(10);
					},
					className: t ? "h-9 rounded-[var(--radius-button,999px)] bg-primary px-3.5 type-footnote font-semibold tabular-nums text-primary-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" : "h-9 rounded-[var(--radius-button,999px)] bg-surface-2 px-3.5 type-footnote font-semibold tabular-nums text-muted-foreground transition-colors hover:bg-surface-3 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
					children: e.label
				}, e.id);
			})
		}), g.length === 0 ? /* @__PURE__ */ (0, X.jsx)("div", {
			className: "my-auto w-full py-2",
			children: /* @__PURE__ */ (0, X.jsx)(jf, {
				icon: /* @__PURE__ */ (0, X.jsx)(qe, {
					className: "size-14 text-primary",
					"aria-hidden": "true"
				}),
				title: `No ${S.find((e) => e.id === d)?.label.toLowerCase() ?? ""} transactions`,
				description: "Try a different filter to see more transactions.",
				action: "Show all transactions",
				onAction: () => f("all")
			})
		}) : /* @__PURE__ */ (0, X.jsxs)("div", {
			className: "grid gap-5",
			children: [
				y.length > 0 && /* @__PURE__ */ (0, X.jsxs)("section", {
					className: "grid gap-2",
					"aria-label": "Pending transactions",
					children: [/* @__PURE__ */ (0, X.jsx)("h3", {
						"data-section-label": !0,
						className: "type-footnote font-medium text-muted-foreground",
						children: "Pending"
					}), /* @__PURE__ */ (0, X.jsx)("ul", {
						className: "grid gap-2",
						children: y.map(C)
					})]
				}),
				x.map((e) => /* @__PURE__ */ (0, X.jsxs)("section", {
					className: "grid gap-2",
					"aria-label": e.label,
					children: [/* @__PURE__ */ (0, X.jsx)("h3", {
						"data-section-label": !0,
						className: "type-footnote font-medium text-muted-foreground",
						children: e.label
					}), /* @__PURE__ */ (0, X.jsx)("ul", {
						className: "grid gap-2",
						children: e.items.map(C)
					})]
				}, e.label)),
				g.length > v.length && /* @__PURE__ */ (0, X.jsx)(ef, {
					variant: "secondary",
					size: "md",
					onClick: () => m((e) => e + 10),
					children: "Show more"
				})
			]
		})]
	});
}
function $p(e) {
	let t = Bp(e);
	if (t.length !== 16) return !1;
	let n = 0, r = !1;
	for (let e = t.length - 1; e >= 0; --e) {
		let i = Number(t[e]);
		r && (i *= 2, i > 9 && (i -= 9)), n += i, r = !r;
	}
	return n % 10 == 0;
}
function em(e) {
	let t = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(e);
	if (!t) return !1;
	let n = Number(t[1]), r = 2e3 + Number(t[2]), i = /* @__PURE__ */ new Date();
	return r > i.getFullYear() || r === i.getFullYear() && n >= i.getMonth() + 1;
}
var tm = { fiat: [
	{
		id: "sepa",
		name: "SEPA transfer",
		detail: "1–2 business days · 2% fee",
		Icon: Le,
		flow: "bank",
		regions: ["DE"]
	},
	{
		id: "card",
		name: "Card",
		detail: "Visa or Mastercard · 3% fee",
		Icon: Ce,
		flow: "card",
		regions: ["PL", "DE"]
	},
	{
		id: "blik",
		name: "BLIK",
		detail: "Pay with your bank app · No fee",
		logo: "../assets/cashier-slides/payment-logos/blik.jpg",
		logoWide: !0,
		flow: "blik",
		regions: ["PL"]
	},
	{
		id: "p24",
		name: "Przelewy24",
		detail: "Pay by bank · 2% fee",
		flow: "bank",
		regions: ["PL"]
	},
	{
		id: "trustly",
		name: "Trustly",
		detail: "Instant bank · 2% fee",
		flow: "bank",
		regions: ["PL"]
	},
	{
		id: "paysafecard",
		name: "Paysafecard",
		detail: "Prepaid voucher · No fee",
		logo: "../assets/cashier-slides/payment-logos/paysafecard.svg",
		logoWide: !0,
		flow: "wallet",
		regions: ["PL"]
	},
	{
		id: "applepay",
		name: "Apple Pay",
		detail: "Express pay · No fee",
		flow: "wallet",
		regions: ["PL"]
	},
	{
		id: "googlepay",
		name: "Google Pay",
		detail: "Express pay · No fee",
		flow: "wallet",
		regions: ["PL"]
	},
	{
		id: "revolut",
		name: "Revolut",
		detail: "Revolut Pay · No fee",
		logo: "../assets/cashier-slides/payment-logos/revolut.svg",
		flow: "wallet",
		regions: ["PL"]
	},
	{
		id: "bank-transfer",
		name: "Bank transfer",
		detail: "Fast transfer · 2% fee",
		Icon: Le,
		flow: "bank",
		regions: ["PL"]
	},
	{
		id: "skrill",
		name: "Skrill",
		detail: "Digital wallet · 2.5% fee",
		logo: "../assets/cashier-slides/payment-logos/skrill.svg",
		logoWide: !0,
		flow: "wallet",
		regions: ["PL", "DE"]
	},
	{
		id: "neteller",
		name: "Neteller",
		detail: "Digital wallet · 2.5% fee",
		logo: "../assets/cashier-slides/payment-logos/neteller.svg",
		logoWide: !0,
		flow: "wallet",
		regions: ["PL", "DE"]
	}
] }, nm = [
	{
		id: "bank-transfer",
		name: "Bank transfer",
		detail: "1–2 business days · 2% fee",
		eta: "1–2 business days",
		Icon: Le,
		flow: "bank",
		regions: ["PL"]
	},
	{
		id: "sepa",
		name: "SEPA transfer",
		detail: "1–3 business days · 2% fee",
		eta: "1–3 business days",
		Icon: Le,
		flow: "bank",
		regions: ["DE"]
	},
	{
		id: "card",
		name: "Card",
		detail: "1–2 business days · 3% fee",
		eta: "1–2 business days",
		Icon: Ce,
		flow: "card",
		regions: ["PL", "DE"]
	},
	{
		id: "blik",
		name: "BLIK",
		detail: "Linked bank account · No fee",
		eta: "Up to 24 hours",
		logo: "../assets/cashier-slides/payment-logos/blik.jpg",
		logoWide: !0,
		flow: "bank",
		regions: ["PL"],
		feeRate: 0
	},
	{
		id: "revolut",
		name: "Revolut",
		detail: "1–2 business days · No fee",
		eta: "1–2 business days",
		logo: "../assets/cashier-slides/payment-logos/revolut.svg",
		flow: "wallet",
		regions: ["PL"]
	},
	{
		id: "skrill",
		name: "Skrill",
		detail: "1–2 business days · 2.5% fee",
		eta: "1–2 business days",
		logo: "../assets/cashier-slides/payment-logos/skrill.svg",
		logoWide: !0,
		flow: "wallet",
		regions: ["PL", "DE"]
	},
	{
		id: "neteller",
		name: "Neteller",
		detail: "1–2 business days · 2.5% fee",
		eta: "1–2 business days",
		logo: "../assets/cashier-slides/payment-logos/neteller.svg",
		logoWide: !0,
		flow: "wallet",
		regions: ["PL", "DE"]
	}
], rm = [
	{
		id: "card",
		name: "Card",
		detail: "1–2 business days · No fee",
		eta: "1–2 business days",
		feeRate: 0,
		minAmount: 100,
		maxAmount: 5e4,
		Icon: Ce,
		flow: "card",
		regions: ["PL"]
	},
	{
		id: "express-elixir",
		name: "Express Elixir",
		detail: "Up to 1 hour · No fee",
		eta: "Up to 1 hour",
		feeRate: 0,
		minAmount: 100,
		maxAmount: 5e4,
		Icon: Le,
		flow: "bank",
		regions: ["PL"]
	},
	{
		id: "bank-transfer",
		name: "Bank transfer",
		detail: "1–2 business days · No fee",
		eta: "1–2 business days",
		feeRate: 0,
		minAmount: 100,
		maxAmount: 1e5,
		Icon: Le,
		flow: "bank",
		regions: ["PL"]
	}
];
function im(e, t = "pl-licensed", n = "ios") {
	let r = n === "ios" ? "googlepay" : "applepay", i = n === "ios" ? "applepay" : "googlepay", a = tm.fiat.filter((t) => t.regions?.includes(e)).filter((e) => t !== "pl-licensed" || kp.has(e.id)).filter((e) => e.id !== r).map((e) => t === "pl-licensed" && jp[e.id] ? {
		...e,
		detail: jp[e.id],
		feeRate: 0
	} : e), o = e === "PL" ? t === "pl-licensed" ? [
		"blik",
		i,
		"p24",
		"card",
		"paysafecard"
	] : Op : ["sepa", "card"];
	return [{
		id: "popular",
		title: "Popular methods",
		methods: o.map((e) => a.find((t) => t.id === e)).filter((e) => !!e)
	}, {
		id: "regular",
		title: "Other methods",
		methods: a.filter((e) => !o.includes(e.id))
	}].filter((e) => e.methods.length > 0);
}
function am({ Icon: e }) {
	return /* @__PURE__ */ (0, X.jsx)(vf, { children: /* @__PURE__ */ (0, X.jsx)(e, {
		className: "size-5 text-zinc-900",
		"aria-hidden": "true"
	}) });
}
function om({ method: e }) {
	let t = (e) => /* @__PURE__ */ (0, X.jsx)(vf, { children: e });
	switch (e.id) {
		case "blik": return t(/* @__PURE__ */ (0, X.jsx)(Hf, { className: "h-[14px] w-auto" }));
		case "p24": return t(/* @__PURE__ */ (0, X.jsx)(qf, { className: "h-[12px] w-auto" }));
		case "trustly": return t(/* @__PURE__ */ (0, X.jsx)(D, {
			variant: "light",
			size: 25,
			className: "shrink-0",
			"aria-hidden": "true"
		}));
		case "paysafecard": return t(/* @__PURE__ */ (0, X.jsx)(w, {
			variant: "light",
			size: 26,
			className: "shrink-0",
			"aria-hidden": "true"
		}));
		case "applepay": return t(/* @__PURE__ */ (0, X.jsx)(Uf, { className: "h-[13px] w-auto" }));
		case "googlepay": return t(/* @__PURE__ */ (0, X.jsx)(Wf, { className: "h-[13px] w-auto" }));
		case "revolut": return t(/* @__PURE__ */ (0, X.jsx)("img", {
			src: "../assets/cashier-slides/payment-logos/revolut.svg",
			alt: "",
			className: "h-[17px] w-auto shrink-0",
			"aria-hidden": "true"
		}));
		case "skrill": return t(/* @__PURE__ */ (0, X.jsx)(E, {
			variant: "light",
			size: 28,
			className: "shrink-0",
			"aria-hidden": "true"
		}));
		case "neteller": return t(/* @__PURE__ */ (0, X.jsx)(C, {
			variant: "light",
			size: 22,
			className: "shrink-0",
			"aria-hidden": "true"
		}));
		case "card": return t(/* @__PURE__ */ (0, X.jsx)(Vf, {}));
		case "bank-transfer": return t(/* @__PURE__ */ (0, X.jsx)(Jf, {}));
		case "express-elixir": return t(/* @__PURE__ */ (0, X.jsx)(Jf, { instant: !0 }));
		case "sepa": return t(/* @__PURE__ */ (0, X.jsx)(T, {
			variant: "light",
			size: 25,
			className: "shrink-0",
			"aria-hidden": "true"
		}));
		default:
			if (e.flow === "wallet") return t(/* @__PURE__ */ (0, X.jsx)(st, {
				className: "size-5 text-zinc-900",
				"aria-hidden": "true"
			}));
			{
				let t = e.Icon ?? st;
				return /* @__PURE__ */ (0, X.jsx)(am, { Icon: t });
			}
	}
}
function sm({ method: e }) {
	switch (e.id) {
		case "blik": return /* @__PURE__ */ (0, X.jsx)(Hf, { className: "h-[12px] w-auto" });
		case "p24": return /* @__PURE__ */ (0, X.jsx)(qf, { className: "h-[9px] w-auto" });
		case "trustly": return /* @__PURE__ */ (0, X.jsx)("svg", {
			viewBox: "15.5 23.5 17.5 14",
			className: "size-3 shrink-0 text-zinc-900",
			fill: "none",
			"aria-hidden": "true",
			children: /* @__PURE__ */ (0, X.jsx)("path", {
				fill: "currentColor",
				d: "M16.77 29.86h5.18v-4.13l4.13 4.13L21.95 34v2.12h5.02v-6.25h4.6V25h-14.8z"
			})
		});
		case "paysafecard": return /* @__PURE__ */ (0, X.jsx)("svg", {
			viewBox: "14 14 60 32",
			className: "h-[7px] w-auto shrink-0",
			"aria-hidden": "true",
			children: /* @__PURE__ */ (0, X.jsx)("path", {
				fill: "#0036C2",
				d: "M74 30q0 .28-.19.47L58.47 45.9a.3.3 0 0 1-.23.1h-.1a.3.3 0 0 1-.3-.2l-.02-.13V30.01q0 .27-.2.46L42.39 45.8a.7.7 0 0 1-.46.19h-.02a.7.7 0 0 1-.45-.19L26.19 30.47a.7.7 0 0 1-.19-.46V30q0-.26.19-.45L41.44 14.2q.2-.18.46-.19h.02q.26 0 .45.19l15.25 15.34a.7.7 0 0 1 .2.46V14.32c0-.18.14-.32.32-.32h.1q.12 0 .22.1l15.35 15.43a.7.7 0 0 1 .19.46"
			})
		});
		case "applepay": return /* @__PURE__ */ (0, X.jsx)(Uf, { className: "h-[12px] w-auto" });
		case "googlepay": return /* @__PURE__ */ (0, X.jsx)(Wf, { className: "h-[11px] w-auto" });
		case "revolut": return /* @__PURE__ */ (0, X.jsx)("img", {
			src: "../assets/cashier-slides/payment-logos/revolut.svg",
			alt: "",
			className: "h-[13px] w-auto shrink-0",
			"aria-hidden": "true"
		});
		case "skrill": return /* @__PURE__ */ (0, X.jsx)(E, {
			variant: "light",
			size: 19,
			className: "shrink-0",
			"aria-hidden": "true"
		});
		case "neteller": return /* @__PURE__ */ (0, X.jsx)(C, {
			variant: "light",
			size: 15,
			className: "shrink-0",
			"aria-hidden": "true"
		});
		case "card": return /* @__PURE__ */ (0, X.jsx)("span", {
			className: "scale-75",
			children: /* @__PURE__ */ (0, X.jsx)(Vf, {})
		});
		case "bank-transfer": return /* @__PURE__ */ (0, X.jsx)(Jf, { className: "size-3.5 shrink-0" });
		case "express-elixir": return /* @__PURE__ */ (0, X.jsx)(Jf, {
			instant: !0,
			className: "size-3.5 shrink-0"
		});
		case "sepa": return /* @__PURE__ */ (0, X.jsx)(T, {
			variant: "light",
			size: 17,
			className: "shrink-0",
			"aria-hidden": "true"
		});
		default: {
			let t = e.Icon ?? st;
			return /* @__PURE__ */ (0, X.jsx)(t, {
				className: "size-3.5 text-zinc-900",
				"aria-hidden": "true"
			});
		}
	}
}
function cm({ details: e, attempted: t, onChange: n, canUseSavedCard: r = !1, onUseSavedCard: i }) {
	let a = fm(Bp(e.number)), o = $p(e.number), s = em(e.expiry), c = e.cvc.length === 3, l = e.holder.trim().length >= 2;
	return /* @__PURE__ */ (0, X.jsxs)("form", {
		className: "grid gap-2",
		"aria-label": "Card details",
		onSubmit: (e) => e.preventDefault(),
		children: [
			/* @__PURE__ */ (0, X.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, X.jsx)("h3", {
					"data-section-label": !0,
					className: "type-footnote font-medium text-muted-foreground",
					children: "Card details"
				}), r && i ? /* @__PURE__ */ (0, X.jsx)("button", {
					type: "button",
					onClick: i,
					className: "rounded type-footnote font-medium text-primary-text transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
					children: "Use saved card"
				}) : null]
			}),
			/* @__PURE__ */ (0, X.jsxs)("div", {
				className: "overflow-hidden rounded-card bg-surface-1",
				children: [
					/* @__PURE__ */ (0, X.jsxs)("div", {
						className: "border-b border-hairline dark:border-hairline",
						children: [/* @__PURE__ */ (0, X.jsx)(Ad, {
							id: "card-number",
							label: "Card number",
							inputMode: "numeric",
							autoComplete: "off",
							maxLength: 19,
							error: t && !o,
							"aria-invalid": t && !o,
							"aria-describedby": t && !o ? "card-number-error" : void 0,
							value: e.number,
							onChange: (e) => n("number", Vp(e.target.value)),
							grouped: !0,
							inputClassName: "rounded-t-[calc(var(--radius-control)-1px)] rounded-b-none",
							trailing: a ? /* @__PURE__ */ (0, X.jsx)("span", {
								className: "pointer-events-none inline-flex h-[22px] items-center justify-center rounded-badge border border-hairline bg-white px-1.5",
								"aria-hidden": "true",
								children: a === "Visa" ? /* @__PURE__ */ (0, X.jsx)(Gf, { className: "h-[9px] w-auto" }) : /* @__PURE__ */ (0, X.jsx)(Kf, { className: "h-[11px] w-auto" })
							}) : /* @__PURE__ */ (0, X.jsx)("button", {
								type: "button",
								"aria-label": "Scan card",
								title: "Scan card",
								onClick: () => {
									n("number", "4242 4242 4242 4242"), n("expiry", "08/29"), n("holder", "Anna Kowalska"), window.requestAnimationFrame(() => document.getElementById("card-cvc")?.dataset?.noFocus);
								},
								className: "flex h-7 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent-soft hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
								children: /* @__PURE__ */ (0, X.jsx)(ce, {
									className: "size-[18px]",
									"aria-hidden": "true"
								})
							})
						}), /* @__PURE__ */ (0, X.jsx)("span", {
							className: "sr-only",
							"aria-live": "polite",
							children: a ? `${a} card detected` : ""
						})]
					}),
					/* @__PURE__ */ (0, X.jsxs)("div", {
						className: "grid grid-cols-2 border-b border-hairline dark:border-hairline",
						children: [/* @__PURE__ */ (0, X.jsx)("div", {
							className: "border-r border-hairline dark:border-hairline",
							children: /* @__PURE__ */ (0, X.jsx)(Ad, {
								id: "card-expiry",
								label: "Expiry date",
								clearable: !1,
								inputMode: "numeric",
								autoComplete: "off",
								maxLength: 5,
								error: t && !s,
								"aria-invalid": t && !s,
								"aria-describedby": t && !s ? "card-expiry-error" : void 0,
								value: e.expiry,
								onChange: (e) => n("expiry", Up(e.target.value)),
								grouped: !0
							})
						}), /* @__PURE__ */ (0, X.jsx)(Ad, {
							id: "card-cvc",
							label: "CVV / CVC",
							type: "password",
							inputMode: "numeric",
							autoComplete: "cc-csc",
							maxLength: 3,
							error: t && !c,
							"aria-invalid": t && !c,
							"aria-describedby": t && !c ? "card-cvc-error" : void 0,
							value: e.cvc,
							onChange: (e) => n("cvc", Bp(e.target.value).slice(0, 3)),
							grouped: !0,
							trailing: /* @__PURE__ */ (0, X.jsxs)(Fu, { children: [/* @__PURE__ */ (0, X.jsx)(Iu, {
								render: /* @__PURE__ */ (0, X.jsx)("button", {
									type: "button",
									"aria-label": "What is CVV / CVC?",
									className: "flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-surface-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
								}),
								children: /* @__PURE__ */ (0, X.jsx)(Yf, {})
							}), /* @__PURE__ */ (0, X.jsxs)(Lu, {
								side: "top",
								align: "end",
								className: "w-56",
								children: [/* @__PURE__ */ (0, X.jsx)(Ru, { children: "What is CVV / CVC?" }), /* @__PURE__ */ (0, X.jsx)(zu, { children: "The 3-digit security code on the back of your card." })]
							})] })
						})]
					}),
					/* @__PURE__ */ (0, X.jsx)("div", { children: /* @__PURE__ */ (0, X.jsx)(Ad, {
						id: "card-holder",
						label: "Name on card",
						clearable: !1,
						autoComplete: "off",
						error: t && !l,
						"aria-invalid": t && !l,
						"aria-describedby": t && !l ? "card-holder-error" : void 0,
						value: e.holder,
						onChange: (e) => n("holder", e.target.value),
						grouped: !0,
						inputClassName: "rounded-t-none rounded-b-[calc(var(--radius-control)-1px)]"
					}) })
				]
			}),
			(t && !o || t && !s || t && !c || t && !l) && /* @__PURE__ */ (0, X.jsxs)("div", {
				className: "grid gap-1 px-1",
				children: [
					t && !o && /* @__PURE__ */ (0, X.jsx)("p", {
						id: "card-number-error",
						className: "type-caption-1 text-danger font-normal",
						role: "alert",
						children: "Check your card number."
					}),
					t && !s && /* @__PURE__ */ (0, X.jsx)("p", {
						id: "card-expiry-error",
						className: "type-caption-1 text-danger font-normal",
						role: "alert",
						children: "Enter a valid date (MM/YY)."
					}),
					t && !c && /* @__PURE__ */ (0, X.jsx)("p", {
						id: "card-cvc-error",
						className: "type-caption-1 text-danger font-normal",
						role: "alert",
						children: "Enter the 3-digit code."
					}),
					t && !l && /* @__PURE__ */ (0, X.jsx)("p", {
						id: "card-holder-error",
						className: "type-caption-1 text-danger font-normal",
						role: "alert",
						children: "Enter the name on your card."
					})
				]
			})
		]
	});
}
function lm({ card: e, cvc: t, attempted: n, onCvcChange: r, onChangeCard: i }) {
	let a = t.length === 3;
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		className: "grid gap-2",
		children: [/* @__PURE__ */ (0, X.jsx)("h3", {
			"data-section-label": !0,
			className: "type-footnote font-medium text-muted-foreground",
			children: "Payment card"
		}), /* @__PURE__ */ (0, X.jsxs)("div", {
			className: "grid gap-2 rounded-card bg-surface-2 p-4",
			children: [/* @__PURE__ */ (0, X.jsxs)("button", {
				type: "button",
				onClick: i,
				className: "flex min-h-14 w-full items-center gap-3 rounded-control bg-surface-1 px-3 py-2 text-left transition-[background-color,transform] duration-150 hover:bg-surface-3/80 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
				children: [
					/* @__PURE__ */ (0, X.jsx)(vf, { children: /* @__PURE__ */ (0, X.jsx)(Vf, {}) }),
					/* @__PURE__ */ (0, X.jsxs)("span", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, X.jsxs)("span", {
							className: "type-subheadline flex min-w-0 items-baseline gap-1.5 text-foreground tabular-nums font-semibold",
							children: [/* @__PURE__ */ (0, X.jsx)("span", {
								className: "truncate",
								children: e.brand
							}), /* @__PURE__ */ (0, X.jsxs)("span", {
								className: "shrink-0",
								children: ["•••• ", e.last4]
							})]
						}), /* @__PURE__ */ (0, X.jsxs)("span", {
							className: "type-caption-1 mt-0.5 block truncate tabular-nums text-muted-foreground font-normal",
							children: [
								"Exp ",
								e.expiry,
								e.issuer ? ` · ${e.issuer}` : ""
							]
						})]
					}),
					/* @__PURE__ */ (0, X.jsxs)("span", {
						className: "inline-flex shrink-0 items-center gap-0.5 type-footnote font-medium text-primary-text",
						children: [/* @__PURE__ */ (0, X.jsx)("span", { children: "Change" }), /* @__PURE__ */ (0, X.jsx)(he, {
							className: "size-4",
							"aria-hidden": "true"
						})]
					})
				]
			}), /* @__PURE__ */ (0, X.jsxs)("div", {
				className: "grid gap-1.5",
				children: [/* @__PURE__ */ (0, X.jsx)(Ad, {
					id: "saved-card-cvc",
					label: "CVV / CVC",
					flat: !0,
					type: "password",
					inputMode: "numeric",
					autoComplete: "cc-csc",
					maxLength: 3,
					error: n && !a,
					"aria-invalid": n && !a,
					"aria-describedby": n && !a ? "saved-card-cvc-error" : void 0,
					value: t,
					onChange: (e) => r(Bp(e.target.value).slice(0, 3)),
					trailing: /* @__PURE__ */ (0, X.jsxs)(Fu, { children: [/* @__PURE__ */ (0, X.jsx)(Iu, {
						render: /* @__PURE__ */ (0, X.jsx)("button", {
							type: "button",
							"aria-label": "What is CVV / CVC?",
							className: "-mr-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-surface-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
						}),
						children: /* @__PURE__ */ (0, X.jsx)(Yf, {})
					}), /* @__PURE__ */ (0, X.jsxs)(Lu, {
						side: "top",
						align: "end",
						className: "w-56",
						children: [/* @__PURE__ */ (0, X.jsx)(Ru, { children: "What is CVV / CVC?" }), /* @__PURE__ */ (0, X.jsx)(zu, { children: "The 3-digit security code on the back of your card." })]
					})] })
				}), n && !a ? /* @__PURE__ */ (0, X.jsx)("p", {
					id: "saved-card-cvc-error",
					className: "type-caption-1 px-1 text-danger font-normal",
					role: "alert",
					children: "Enter the 3-digit code."
				}) : null]
			})]
		})]
	});
}
function um({ amount: e, currency: t, error: n, onChange: r, direction: i = "deposit", minAmount: a = Tp, maxAmount: o = Ep, feeAwareMax: s, subline: c }) {
	let l = Number(Kd(e, "pl-PL", Rd(t)) || "0"), u = i === "withdrawal" ? "withdrawal-amount" : "deposit-amount", d = i === "withdrawal" ? "Withdrawal amount" : "Deposit amount", f = i === "withdrawal" && s !== void 0 ? Math.min(o, s) : o, p = wp(a, f), m = c ?? (i === "withdrawal" ? o > 0 ? `Available ${Ud(o, t, "pl-PL")}` : "No balance available to withdraw" : `Min ${Ud(a, t, "pl-PL")} · Max ${Ud(f, t, "pl-PL")}`);
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		className: "grid",
		children: [
			/* @__PURE__ */ (0, X.jsxs)("div", {
				className: "grid",
				children: [/* @__PURE__ */ (0, X.jsx)(lf, {
					id: u,
					label: d,
					value: e,
					currency: t,
					error: !!n,
					flat: !0,
					describedBy: n ? `${u}-error` : `${u}-hint`,
					onChange: r
				}), n ? /* @__PURE__ */ (0, X.jsx)("p", {
					id: `${u}-error`,
					className: "type-caption-1 mt-2 px-0.5 text-left text-danger font-normal",
					role: "alert",
					children: n
				}) : i === "withdrawal" && s !== void 0 && s >= a ? /* @__PURE__ */ (0, X.jsxs)("div", {
					className: "mt-2 flex items-start justify-between gap-3 px-0.5",
					children: [/* @__PURE__ */ (0, X.jsx)("p", {
						id: `${u}-hint`,
						className: "min-w-0 type-caption-1 text-left tabular-nums text-muted-foreground font-normal",
						children: m
					}), /* @__PURE__ */ (0, X.jsx)("button", {
						type: "button",
						onClick: () => r(String(Number(s.toFixed(Rd(t))))),
						"aria-label": `Withdraw all ${Ud(s, t, fp)}`,
						className: "shrink-0 rounded type-caption-1 font-semibold text-primary-text transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
						children: "Withdraw all"
					})]
				}) : /* @__PURE__ */ (0, X.jsx)("p", {
					id: `${u}-hint`,
					className: "type-caption-1 mt-2 px-0.5 text-left tabular-nums text-muted-foreground font-normal",
					children: m
				})]
			}),
			i === "withdrawal" && s !== void 0 && s < a ? /* @__PURE__ */ (0, X.jsx)("p", {
				className: "mt-3 type-caption-1 text-muted-foreground font-normal",
				children: "Your balance does not cover the minimum withdrawal and fee. Add funds to continue."
			}) : null,
			p.length > 0 && /* @__PURE__ */ (0, X.jsx)("div", {
				className: "mt-2.5",
				children: /* @__PURE__ */ (0, X.jsx)(uf, {
					amounts: p,
					format: (e) => Wd(e, "pl-PL"),
					value: p.includes(l) ? l : null,
					surface: "card",
					onSelect: (e) => r(String(e))
				})
			})
		]
	});
}
var dm = [
	{
		id: "mbank",
		name: "mBank"
	},
	{
		id: "ing",
		name: "ING Bank Śląski"
	},
	{
		id: "pkobp",
		name: "PKO Bank Polski"
	}
];
function fm(e) {
	if (e.startsWith("4")) return "Visa";
	if (/^5[1-5]/.test(e)) return "Mastercard";
	if (e.length >= 4) {
		let t = Number(e.slice(0, 4));
		if (t >= 2221 && t <= 2720) return "Mastercard";
	}
	return null;
}
function pm(e) {
	let t = e.replace(/\s/g, "").toUpperCase();
	return t.length < 8 ? t : `${t.slice(0, 4)} •••• •••• ${t.slice(-4)}`;
}
function mm({ details: e, attempted: t, onChange: n }) {
	let r = $p(e.number);
	return /* @__PURE__ */ (0, X.jsx)("div", {
		className: "grid gap-3",
		children: /* @__PURE__ */ (0, X.jsxs)("div", {
			className: "grid gap-2",
			children: [
				/* @__PURE__ */ (0, X.jsx)(Ad, {
					id: "payout-card-number",
					label: "Card number",
					inputMode: "numeric",
					autoComplete: "off",
					maxLength: 19,
					error: t && !r,
					"aria-invalid": t && !r,
					"aria-describedby": t && !r ? "payout-card-number-error" : "payout-card-hint",
					value: e.number,
					onChange: (e) => n("number", Vp(e.target.value))
				}),
				/* @__PURE__ */ (0, X.jsx)("p", {
					id: "payout-card-hint",
					className: "type-caption-1 text-muted-foreground font-normal",
					children: "The card must be in your name and verified. We store only the last 4 digits."
				}),
				t && !r && /* @__PURE__ */ (0, X.jsx)("p", {
					id: "payout-card-number-error",
					className: "type-caption-1 text-danger font-normal",
					role: "alert",
					children: "Check your card number."
				})
			]
		})
	});
}
function hm({ kind: e, cardDetails: t, onCardChange: n, attempted: r, bank: i, onBankChange: a, iban: o, onIbanChange: s, walletEmail: c, onWalletEmailChange: l, error: u }) {
	return /* @__PURE__ */ (0, X.jsx)("div", {
		className: "grid gap-3",
		children: /* @__PURE__ */ (0, X.jsxs)("div", {
			className: "grid gap-2.5",
			children: [e === "card" ? /* @__PURE__ */ (0, X.jsx)(mm, {
				details: t,
				attempted: r,
				onChange: n
			}) : e === "wallet" ? /* @__PURE__ */ (0, X.jsxs)("div", {
				className: "grid gap-1.5",
				children: [/* @__PURE__ */ (0, X.jsx)(Ad, {
					id: "withdrawal-wallet",
					label: "Wallet email",
					type: "email",
					autoComplete: "off",
					value: c,
					onChange: (e) => l(e.target.value)
				}), /* @__PURE__ */ (0, X.jsx)("p", {
					className: "type-caption-1 px-0.5 text-muted-foreground font-normal",
					children: "Must match the email you used to deposit."
				})]
			}) : /* @__PURE__ */ (0, X.jsxs)("div", {
				className: "grid gap-2",
				children: [
					/* @__PURE__ */ (0, X.jsx)("h3", {
						"data-section-label": !0,
						className: "type-footnote font-medium text-muted-foreground",
						children: "Polish bank account"
					}),
					/* @__PURE__ */ (0, X.jsxs)("div", {
						className: "grid gap-2 rounded-card bg-surface-2 p-4",
						children: [/* @__PURE__ */ (0, X.jsx)(bf, {
							id: "withdrawal-bank",
							label: "Bank",
							hideLabel: !0,
							borderless: !0,
							sheetTitle: "Choose your bank",
							placeholder: "Choose your bank",
							value: i,
							options: Fd(dm),
							onChange: a
						}), /* @__PURE__ */ (0, X.jsx)(Ad, {
							id: "withdrawal-iban",
							label: "Account number",
							flat: !0,
							autoComplete: "off",
							value: o,
							onChange: (e) => s(Hp(e.target.value)),
							inputClassName: "font-numeric type-callout uppercase tabular-nums",
							trailing: o ? /* @__PURE__ */ (0, X.jsx)("button", {
								type: "button",
								"aria-label": "Clear account number",
								onClick: () => s(""),
								className: "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-3 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
								children: /* @__PURE__ */ (0, X.jsx)(lt, {
									className: "size-5",
									"aria-hidden": "true"
								})
							}) : void 0
						})]
					}),
					/* @__PURE__ */ (0, X.jsx)("p", {
						className: "type-caption-1 px-0.5 text-muted-foreground font-normal",
						children: "Account must be in your name. All withdrawals go to this IBAN."
					})
				]
			}), u ? /* @__PURE__ */ (0, X.jsx)("p", {
				className: "px-0.5 type-caption-1 text-danger",
				role: "alert",
				children: u
			}) : null]
		})
	});
}
function gm({ recentDeposits: e, region: t, selectedId: n, bonusOffer: r, activeBonus: i, bonusOptedIn: a = !1, onOpenAll: o, onSelectRepeat: s }) {
	return e.length === 0 ? null : /* @__PURE__ */ (0, X.jsxs)("section", {
		"aria-labelledby": "recent-deposits-title",
		className: "grid min-w-0 gap-2",
		children: [/* @__PURE__ */ (0, X.jsxs)("div", {
			className: "flex items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, X.jsx)("h2", {
				id: "recent-deposits-title",
				"data-section-label": !0,
				className: "type-footnote font-semibold text-muted-foreground",
				children: "Quick deposit"
			}), e.length > 1 ? /* @__PURE__ */ (0, X.jsxs)("button", {
				type: "button",
				onClick: o,
				className: "inline-flex min-h-6 shrink-0 items-center gap-0.5 rounded type-footnote font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
				children: [
					"All ",
					e.length,
					/* @__PURE__ */ (0, X.jsx)(he, {
						className: "size-3.5",
						"aria-hidden": "true"
					})
				]
			}) : null]
		}), /* @__PURE__ */ (0, X.jsx)("div", {
			className: "-mx-4 mb-[-12px] flex snap-x snap-mandatory gap-2 overflow-x-auto scroll-px-4 px-4 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
			children: e.map((e, o) => {
				let c = tm.fiat.find((n) => n.name === e.method && (n.regions?.includes(t) ?? !0));
				if (!c) return null;
				let l = n === e.id, u = (c.id === "blik" || c.id === "card") && r && !i && a && !r.lockedReason ? _p(r, e.amount) : 0, d = c.id === "card" ? (e.destination ?? "•••• 4242").replace(/^(Visa|Mastercard)\s+/i, "") : o === 0 ? "Last used" : "Instant", f = c.id === "blik" ? "bg-[linear-gradient(128deg,rgb(242_46_89/0)_0%,rgb(242_46_89/0.09)_100%)]" : c.id === "card" ? "bg-[linear-gradient(128deg,rgb(0_110_255/0)_0%,rgb(0_110_255/0.11)_100%)]" : c.id === "p24" ? "bg-[linear-gradient(128deg,rgb(235_122_20/0)_0%,rgb(235_122_20/0.1)_100%)]" : void 0;
				return /* @__PURE__ */ (0, X.jsxs)("button", {
					type: "button",
					"aria-haspopup": "dialog",
					"aria-expanded": l,
					onClick: () => s(e),
					className: Y("flex w-[176px] shrink-0 snap-start flex-col justify-between gap-3 rounded-card bg-surface-2 p-3 text-left transition-[transform] duration-150 hover:bg-surface-3/60 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring", f, l && "ring-2 ring-inset ring-primary"),
					children: [/* @__PURE__ */ (0, X.jsxs)("span", {
						className: "flex w-full items-center justify-between gap-2",
						children: [c.id === "card" ? /* @__PURE__ */ (0, X.jsx)(vf, { children: e.destination?.toLowerCase().includes("master") ? /* @__PURE__ */ (0, X.jsx)(Kf, {
							className: "h-[14px] w-auto shrink-0",
							"aria-hidden": "true"
						}) : /* @__PURE__ */ (0, X.jsx)(Gf, {
							className: "h-[11px] w-auto shrink-0",
							"aria-hidden": "true"
						}) }) : /* @__PURE__ */ (0, X.jsx)(om, { method: c }), /* @__PURE__ */ (0, X.jsx)("span", {
							className: "truncate type-caption-1 font-semibold text-muted-foreground tabular-nums",
							children: d
						})]
					}), /* @__PURE__ */ (0, X.jsxs)("span", {
						className: "flex w-full items-center justify-between gap-1 tabular-nums",
						children: [/* @__PURE__ */ (0, X.jsx)("span", {
							className: "min-w-0 truncate type-subheadline font-semibold text-foreground",
							children: Wd(e.amount, fp)
						}), u > 0 && /* @__PURE__ */ (0, X.jsx)(Ff, { label: `+${Ud(u, e.currency, "pl-PL")}` })]
					})]
				}, e.id);
			})
		})]
	});
}
function _m({ methods: e, label: t, onSelect: n, bonusEligibleIds: r }) {
	return /* @__PURE__ */ (0, X.jsx)(ff, {
		label: t,
		children: e.map((e) => /* @__PURE__ */ (0, X.jsx)(_f, {
			icon: /* @__PURE__ */ (0, X.jsx)(om, { method: e }),
			title: e.name,
			description: e.detail,
			badge: e.badge ? /* @__PURE__ */ (0, X.jsx)(Lf, {
				tone: e.badgeTone ?? "info",
				label: e.badge
			}) : r && !r.includes(e.id) ? /* @__PURE__ */ (0, X.jsx)(Lf, { tone: "default" }) : void 0,
			variant: "navigate",
			onClick: () => n(e.id)
		}, e.id))
	});
}
function vm(e, t) {
	return e.flow === "wallet" || e.flow === "bank" ? `Continue to ${e.name}` : t ? `Deposit ${t}` : "Deposit";
}
function ym({ onUseCodeInstead: e }) {
	return /* @__PURE__ */ (0, X.jsxs)(Af, {
		tone: "info",
		title: "BLIK 1-Click active",
		icon: /* @__PURE__ */ (0, X.jsx)(pf, { selected: !0 }),
		children: [/* @__PURE__ */ (0, X.jsx)("p", { children: "Approve the prompt in your bank app — no code needed." }), e && /* @__PURE__ */ (0, X.jsx)("button", {
			type: "button",
			onClick: e,
			className: "mt-2 inline-flex min-h-6 items-center justify-self-start rounded type-footnote font-semibold text-primary-text transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
			children: "Use a 6-digit code instead"
		})]
	});
}
function bm({ depositAmount: e, fee: t, currency: n, bonusAmount: r, bonusLabel: i, destinationLabel: a, isWithdrawal: o = !1 }) {
	let s = t === null ? null : e + t, c = !o && r !== void 0 && r > 0;
	return /* @__PURE__ */ (0, X.jsxs)(Sf, {
		variant: "receipt",
		collapsible: !0,
		collapsedLabel: /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)("span", {
			className: "shrink-0",
			children: "Payment summary"
		}), /* @__PURE__ */ (0, X.jsxs)("span", {
			className: "ml-auto inline-flex shrink-0 items-center gap-2",
			children: [c ? /* @__PURE__ */ (0, X.jsxs)("span", {
				className: "font-semibold text-[var(--fee-free,var(--success))]",
				children: ["+", pp(r, n)]
			}) : null, /* @__PURE__ */ (0, X.jsx)("span", {
				className: "shrink-0 font-bold text-foreground",
				children: s === null ? "Calculated by provider" : pp(s, n)
			})]
		})] }),
		children: [
			/* @__PURE__ */ (0, X.jsx)($, {
				label: o ? "You withdraw" : "Deposit",
				value: pp(e, n)
			}),
			c ? /* @__PURE__ */ (0, X.jsx)($, {
				label: i ?? "Bonus",
				value: `+${pp(r, n)}`,
				positive: !0
			}) : null,
			o && a ? /* @__PURE__ */ (0, X.jsx)($, {
				label: "Destination",
				value: a
			}) : null,
			/* @__PURE__ */ (0, X.jsx)($, {
				label: "Fee",
				value: t === null ? "Determined by provider" : t === 0 ? "No fee" : pp(t, n),
				positive: t === 0
			}),
			/* @__PURE__ */ (0, X.jsx)($, {
				label: o ? "Total deducted" : "Total to pay",
				value: s === null ? "Determined by provider" : pp(s, n),
				emphasis: !0
			})
		]
	});
}
function xm({ method: e, amount: t, currency: n, amountError: r, cardDetails: i, cardAttempted: a, saveCard: o, onSaveCardChange: s, activeSavedCard: c, savedCardsCount: l = 0, useNewCard: u = !1, savedCardCvc: d = "", onSavedCardCvcChange: f, onOpenSavedCards: p, onUseSavedCard: m, onAmountChange: h, onCardChange: g, blikCode: _, setBlikCode: v, bank: y, setBank: b, blikOneClick: x = !1, onBlikOneClickChange: S, blikOneClickActive: C = !1, onUseBlikCodeInstead: w, bonusPlacement: T = "before-auth", direction: E = "deposit", minAmount: D = Tp, maxAmount: O = Ep, methodMaxAmount: k = Ep, feeRate: A, feeAwareMax: j, dailyLimitInfo: M, dailyDepositLimit: N, remainingDailyLimit: P, bonusSlot: F, bonusRewardAmount: ee, bonusRewardLabel: te, cardBlock: ne = null, onSwitchToBlik: I, summaryInFooter: re = !1 }) {
	let L = zp(t, e, n, D, k, A), ie = E === "withdrawal", ae = ie ? O : Math.min(k, O), oe = L && L.fee !== null ? `Total deducted ${pp(L.deposit + L.fee, n)}` : void 0, se = !ie && N !== void 0 && P !== void 0 ? /* @__PURE__ */ (0, X.jsxs)("span", {
		className: "inline-flex flex-wrap items-center gap-x-1",
		children: [/* @__PURE__ */ (0, X.jsxs)("span", { children: [
			"Min ",
			Ud(D, n, fp),
			" · Max ",
			Ud(ae, n, fp)
		] }), /* @__PURE__ */ (0, X.jsxs)(Fu, { children: [/* @__PURE__ */ (0, X.jsx)(Iu, {
			render: /* @__PURE__ */ (0, X.jsx)("button", {
				type: "button",
				"aria-label": "Daily deposit limit details",
				className: "inline-flex size-4 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
			}),
			children: /* @__PURE__ */ (0, X.jsx)(Fe, {
				className: "size-3",
				"aria-hidden": "true"
			})
		}), /* @__PURE__ */ (0, X.jsxs)(Lu, {
			side: "bottom",
			className: "w-60",
			children: [/* @__PURE__ */ (0, X.jsx)(Ru, { children: "Daily deposit limit" }), /* @__PURE__ */ (0, X.jsxs)(zu, { children: [
				"Your daily responsible play limit resets at midnight. You have ",
				Ud(P, n, fp),
				" remaining out of ",
				Ud(N, n, fp),
				" today."
			] })]
		})] })]
	}) : ae >= D ? `Min ${Ud(D, n, fp)} · Max ${Ud(ae, n, fp)}` : `Daily limit reached (${Ud(ae, n, fp)} left today)`, R = e.flow === "blik" || e.flow === "card" || e.flow === "bank" || e.flow === "wallet", ce = !!L && !re, le = e.flow === "card" && !!(c && !u && f && p), ue = e.flow === "card" && !le, de = l >= 10, z = /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)(um, {
		amount: t,
		currency: n,
		error: r,
		onChange: h,
		direction: E,
		minAmount: D,
		maxAmount: ae,
		feeAwareMax: j,
		subline: ie ? oe : se
	}), e.flow === "blik" && L && L.deposit > 3e3 && /* @__PURE__ */ (0, X.jsx)(Af, {
		tone: "neutral",
		title: "Your bank may limit this payment",
		children: "BLIK limits are set by your bank. If the payment is declined, check your BLIK limit in your bank app or pay with Przelewy24."
	})] }), fe = /* @__PURE__ */ (0, X.jsx)(kd, {
		id: "blik-code",
		label: "6-digit BLIK code",
		value: _,
		onChange: v,
		surface: "card",
		variant: "floating"
	}), pe = e.flow === "blik" && !ie && !C;
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		className: "grid gap-3",
		children: [
			pe ? /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsxs)(hf, {
				className: "gap-0 overflow-hidden p-0",
				children: [/* @__PURE__ */ (0, X.jsx)("div", {
					className: "p-4",
					children: z
				}), /* @__PURE__ */ (0, X.jsx)("div", {
					className: "px-4 pb-4 pt-2",
					children: fe
				})]
			}), F && T === "before-auth" ? F : null] }) : /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)(hf, { children: z }), ne && e.flow === "card" ? /* @__PURE__ */ (0, X.jsxs)(Af, {
				tone: "info",
				title: ne === "unsupported" ? "This card isn’t supported for this transaction" : "Daily card limit reached",
				children: [/* @__PURE__ */ (0, X.jsx)("p", { children: ne === "unsupported" ? "Try another card below or switch to BLIK. Your entered amount stays ready." : "You’ve reached today’s deposit limit for this card. Try another card below or switch to BLIK. Your entered amount stays ready." }), /* @__PURE__ */ (0, X.jsxs)("button", {
					type: "button",
					onClick: I,
					className: "mt-2 inline-flex items-center gap-1 type-footnote font-semibold text-primary-text transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
					children: ["Switch to BLIK", /* @__PURE__ */ (0, X.jsx)(he, {
						className: "size-3.5",
						"aria-hidden": "true"
					})]
				})]
			}) : F && T === "before-auth" ? F : null] }),
			R && !pe && e.flow === "card" ? le && c && f && p ? /* @__PURE__ */ (0, X.jsx)(lm, {
				card: c,
				cvc: d,
				attempted: a,
				onCvcChange: f,
				onChangeCard: p
			}) : /* @__PURE__ */ (0, X.jsx)(hf, { children: /* @__PURE__ */ (0, X.jsx)(cm, {
				details: i,
				attempted: a,
				onChange: g,
				canUseSavedCard: !!c,
				onUseSavedCard: m
			}) }) : null,
			R && !pe && e.flow === "wallet" ? /* @__PURE__ */ (0, X.jsx)("p", {
				className: "type-caption-1 px-0.5 text-muted-foreground font-normal",
				children: e.id === "applepay" ? "Confirm with Face ID or Touch ID." : e.id === "googlepay" ? "Confirm with your saved Google Pay card." : `You’ll continue to ${e.name} to complete your ${ie ? "withdrawal" : "payment"}.`
			}) : null,
			R && !pe && e.flow === "bank" ? /* @__PURE__ */ (0, X.jsx)(bf, {
				id: "bank-choice",
				label: "Bank",
				hideLabel: !0,
				sheetTitle: "Choose your bank",
				placeholder: "Choose your bank",
				value: y,
				options: Pd(e.id === "p24" ? Lp : Ip),
				surface: "card",
				hint: e.id === "p24" || e.id === "trustly" ? `You’ll continue to ${e.name}${y ? ` with ${y}` : ""} to confirm your ${ie ? "withdrawal" : "payment"}.` : `Continue to your bank to confirm your ${ie ? "withdrawal" : "payment"}.`,
				onChange: b
			}) : null,
			R && !pe && e.flow === "blik" ? /* @__PURE__ */ (0, X.jsx)(hf, { children: C ? /* @__PURE__ */ (0, X.jsx)(ym, { onUseCodeInstead: w }) : fe }) : null,
			ue && /* @__PURE__ */ (0, X.jsx)(gf, {
				id: "save-card-toggle",
				label: "Save card for later",
				description: de ? "10 saved cards limit reached. Remove a card in Saved cards to save this one." : "Faster deposits next time. No need to re-enter card details.",
				checked: !!o,
				disabled: de,
				onCheckedChange: s
			}),
			e.flow === "blik" && !C && S && /* @__PURE__ */ (0, X.jsx)(gf, {
				id: "blik-one-click-toggle",
				label: "Save BLIK 1-Click",
				description: "One tap next time. Your bank confirms.",
				checked: x,
				onCheckedChange: S
			}),
			F && T === "after-auth" ? F : null,
			ce && L && /* @__PURE__ */ (0, X.jsx)(bm, {
				depositAmount: L.deposit,
				fee: L.fee,
				currency: n,
				bonusAmount: ee,
				bonusLabel: te,
				destinationLabel: e.name,
				isWithdrawal: ie
			})
		]
	});
}
function Sm({ value: e, options: t, ariaLabel: n, onChange: r, size: i = "md", variant: a = "primary", className: o }) {
	let s = (n) => {
		let i = t.findIndex((t) => t.value === e);
		i !== -1 && (n.key === "ArrowRight" || n.key === "ArrowDown" || n.key === "ArrowLeft" || n.key === "ArrowUp") && (n.preventDefault(), r(t[(i + 1) % 2].value));
	}, c = t[1].value === e;
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		role: "radiogroup",
		"aria-label": n,
		onKeyDown: s,
		className: Y("relative grid grid-cols-2 rounded-[var(--radius-button,999px)] bg-well p-1", i === "sm" ? "h-9" : "h-11 w-[240px] max-w-full", o),
		children: [/* @__PURE__ */ (0, X.jsx)("span", {
			"aria-hidden": "true",
			className: Y("pointer-events-none absolute bottom-1 left-1 top-1 w-[calc(50%-4px)] rounded-[calc(var(--radius-button,999px)-2px)] shadow-none transition-transform duration-150 ease-out", a === "neutral" ? "bg-background" : "bg-[var(--button-bg-primary)]", c ? "translate-x-full" : "translate-x-0")
		}), t.map((t) => {
			let n = e === t.value;
			return /* @__PURE__ */ (0, X.jsx)("button", {
				type: "button",
				role: "radio",
				"aria-checked": n,
				tabIndex: n ? 0 : -1,
				onClick: () => r(t.value),
				className: Y("relative z-10 h-full min-w-0 truncate rounded-[calc(var(--radius-button,999px)-2px)] bg-transparent px-4 type-subheadline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", n ? Y("font-semibold", a === "neutral" ? "text-foreground" : "text-[var(--button-text-primary)]") : "font-normal text-muted-foreground hover:text-foreground"),
				children: t.label
			}, t.value);
		})]
	});
}
function Cm({ mode: e, onChange: t, className: n }) {
	return /* @__PURE__ */ (0, X.jsx)(Sm, {
		value: e,
		ariaLabel: "Cashier direction",
		options: [{
			value: "deposit",
			label: "Deposit"
		}, {
			value: "withdrawal",
			label: "Withdraw"
		}],
		onChange: t,
		className: n
	});
}
function wm({ onCheck: e, onConfirm: t, locale: n = "en-GB", visible: r = !0, direction: i = "deposit", amountLabel: a, destinationLabel: o, compact: s = !1, variant: c = "secondary", size: l = "md", fullWidth: u, className: d }) {
	let f = Bu[n], p = i === "withdrawal", [m, h] = (0, _.useState)(!1), [g, v] = (0, _.useState)(!1), [y, b] = (0, _.useState)(!1), [x, S] = (0, _.useState)(!1), [C, w] = (0, _.useState)(!1), T = async () => {
		v(!0), b(!1), w(!1), h(!0);
		try {
			b(await e());
		} catch {
			b(!1);
		} finally {
			v(!1);
		}
	}, E = () => {
		x || h(!1);
	}, D = async () => {
		S(!0), w(!1);
		try {
			await t() ? h(!1) : w(!0);
		} catch {
			w(!0);
		} finally {
			S(!1);
		}
	}, O = p ? "Cancel withdrawal" : f.cancelOpen, k = p ? "Checking withdrawal status" : f.cancelChecking, A = p ? "Confirming whether this payout is still in review." : f.cancelCheckingBody, j = g ? k : C ? p ? "Couldn't cancel this withdrawal" : f.cancelErrorTitle : y ? p ? "Cancel this withdrawal?" : f.cancelTitle : p ? "Already sent for payout" : f.cancelBlocked, M = g ? A : y ? p ? `${a ?? "This withdrawal"} hasn't been sent to ${o ?? "your account"} yet. Canceling returns the full amount to your balance immediately.` : f.cancelBody : p ? `This withdrawal has already been sent to ${o ?? "your account"} and can't be canceled.` : f.cancelBlockedBody, N = p ? "Cancel & return funds" : f.cancelOpen, P = p ? "Keep waiting" : f.cancelKeep, F = p ? "Something went wrong on our side. Your withdrawal is still active, and we'll keep checking its status automatically." : f.cancelError;
	return /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [r && /* @__PURE__ */ (0, X.jsx)(ef, {
		variant: c,
		size: l,
		fullWidth: u,
		className: Y(s && "px-3 type-footnote", d),
		onClick: T,
		children: O
	}), /* @__PURE__ */ (0, X.jsxs)(Qd, {
		open: m,
		title: j,
		onClose: E,
		compact: !0,
		footer: /* @__PURE__ */ (0, X.jsx)("div", {
			className: "grid gap-2",
			children: p && y ? C ? /* @__PURE__ */ (0, X.jsx)(ef, {
				variant: "primary",
				disabled: g || x,
				onClick: E,
				children: P
			}) : /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)(ef, {
				variant: "primary",
				loading: x,
				loadingLabel: f.cancelProgress,
				disabled: g || x,
				onClick: D,
				children: N
			}), /* @__PURE__ */ (0, X.jsx)(ef, {
				variant: "secondary",
				disabled: g || x,
				onClick: E,
				children: P
			})] }) : /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)(ef, {
				loading: g,
				loadingLabel: k,
				disabled: g || x,
				onClick: E,
				children: g || y ? P : f.cancelGotIt
			}), y && !C && /* @__PURE__ */ (0, X.jsx)(ef, {
				variant: "danger",
				loading: x,
				loadingLabel: f.cancelProgress,
				disabled: g || x,
				onClick: D,
				children: N
			})] })
		}),
		children: [!C && /* @__PURE__ */ (0, X.jsx)("p", {
			className: "type-subheadline text-muted-foreground font-normal",
			children: M
		}), C && /* @__PURE__ */ (0, X.jsx)(Af, {
			tone: "danger",
			title: F,
			className: "mt-3"
		})]
	})] });
}
function Tm({ statusTab: e, detailsTab: t }) {
	let [n, r] = (0, _.useState)("status");
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		className: "overflow-hidden rounded-card bg-surface-2 p-4",
		children: [/* @__PURE__ */ (0, X.jsx)(Sm, {
			value: n,
			size: "sm",
			variant: "neutral",
			ariaLabel: "Transaction views",
			options: [{
				value: "status",
				label: "Status"
			}, {
				value: "details",
				label: "Details"
			}],
			onChange: r,
			className: "w-full"
		}), /* @__PURE__ */ (0, X.jsx)("div", {
			className: "mt-4",
			children: n === "status" ? e : t
		})]
	});
}
function Em({ title: e, subtitle: t, amountText: n, statusLabel: r, ringTone: i, timeline: a, cancelable: o, direction: s = "deposit", amountLabel: c, destinationLabel: l, expanded: u, onExpandChange: d, onOpenFull: f, onCancel: p, onCheckCancel: m, onContactSupport: h, mode: g = "home", className: v }) {
	let [y, b] = (0, _.useState)(!1), x = u ?? y, S = () => {
		let e = !x;
		u === void 0 && b(e), d?.(e);
	}, C = i === "success" ? "success" : i === "error" ? "error" : i === "neutral" ? "neutral" : "warning";
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		className: Y("overflow-hidden rounded-card bg-surface-2 transition-[background-color] duration-150", v),
		children: [/* @__PURE__ */ (0, X.jsx)("button", {
			type: "button",
			"aria-expanded": x,
			onClick: S,
			className: Y("w-full bg-transparent px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring", x ? "dark:bg-surface-3/45" : "dark:hover:bg-surface-3/30"),
			children: /* @__PURE__ */ (0, X.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [
					/* @__PURE__ */ (0, X.jsx)(Df, {
						tone: C,
						className: "shrink-0"
					}),
					/* @__PURE__ */ (0, X.jsxs)("span", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, X.jsx)("span", {
							className: "type-subheadline block truncate font-semibold text-foreground",
							children: e
						}), t ? /* @__PURE__ */ (0, X.jsx)("span", {
							className: "type-footnote mt-0.5 block truncate font-normal text-muted-foreground",
							children: t
						}) : null]
					}),
					n || r ? /* @__PURE__ */ (0, X.jsxs)("span", {
						className: "flex shrink-0 flex-col items-end gap-0.5",
						children: [n ? /* @__PURE__ */ (0, X.jsx)("span", {
							className: "type-subheadline font-semibold tabular-nums text-foreground",
							children: n
						}) : null, r]
					}) : null,
					/* @__PURE__ */ (0, X.jsxs)("span", {
						className: "inline-flex shrink-0 items-center",
						children: [/* @__PURE__ */ (0, X.jsx)(z, {
							className: Y("size-4 text-text-tertiary transition-transform duration-150", x && "rotate-180"),
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, X.jsx)("span", {
							className: "sr-only",
							children: x ? "Hide details" : "Show details"
						})]
					})
				]
			})
		}), x ? /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)("div", {
			className: "mx-4 h-px bg-foreground/[0.045] dark:bg-hairline",
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, X.jsxs)("div", {
			className: "p-4",
			children: [a, g === "home" && (p && m || h || f && s !== "withdrawal") ? /* @__PURE__ */ (0, X.jsxs)("div", {
				className: "mt-4 grid gap-2",
				children: [
					(s === "withdrawal" || o) && p && m ? /* @__PURE__ */ (0, X.jsx)(wm, {
						visible: !0,
						variant: "danger",
						size: "md",
						fullWidth: !0,
						direction: s,
						amountLabel: c,
						destinationLabel: l,
						onCheck: m,
						onConfirm: p
					}) : null,
					f && s !== "withdrawal" ? /* @__PURE__ */ (0, X.jsx)(ef, {
						variant: "support",
						size: "md",
						onClick: f,
						children: "View full status"
					}) : null,
					h ? /* @__PURE__ */ (0, X.jsx)(tf, {
						variant: "ghost",
						size: "md",
						onClick: h
					}) : null
				]
			}) : null]
		})] }) : null]
	});
}
function Dm({ reference: e, copy: t, className: n, inline: r = !1 }) {
	let [i, a] = (0, _.useState)(""), o = i === t.copiedReference, s = /* @__PURE__ */ (0, X.jsx)("button", {
		type: "button",
		"aria-label": t.copyReference,
		onClick: async () => {
			try {
				await navigator.clipboard.writeText(e), a(t.copiedReference), window.setTimeout(() => a(""), 2e3);
			} catch {
				a(t.copyFailed);
			}
		},
		className: Y("flex shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-3 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-95", r ? "-my-1.5 -mr-2 size-8" : "size-11"),
		children: o ? /* @__PURE__ */ (0, X.jsx)(ue, {
			className: "size-4 text-success",
			"aria-hidden": "true"
		}) : /* @__PURE__ */ (0, X.jsx)(xe, {
			className: "size-4",
			"aria-hidden": "true"
		})
	});
	return r ? /* @__PURE__ */ (0, X.jsxs)("span", {
		className: Y("flex min-w-0 items-center gap-1", n),
		children: [
			/* @__PURE__ */ (0, X.jsx)("span", {
				className: "type-numeric text-foreground",
				children: e
			}),
			s,
			/* @__PURE__ */ (0, X.jsx)("span", {
				role: "status",
				className: "sr-only",
				children: i
			})
		]
	}) : /* @__PURE__ */ (0, X.jsxs)("div", {
		className: Y("grid gap-1", n),
		children: [
			/* @__PURE__ */ (0, X.jsx)("span", {
				className: "type-caption-1 text-muted-foreground",
				children: t.reference
			}),
			/* @__PURE__ */ (0, X.jsxs)("span", {
				className: "flex min-w-0 items-center gap-2",
				children: [/* @__PURE__ */ (0, X.jsx)("span", {
					className: "type-numeric min-w-0 flex-1 break-all text-foreground",
					children: e
				}), s]
			}),
			/* @__PURE__ */ (0, X.jsx)("span", {
				role: "status",
				className: "sr-only",
				children: i
			})
		]
	});
}
function Om({ status: e, flow: t, cancelable: n, destination: r, eta: i, declineReason: a, amountLabel: b }) {
	let o = e === "success", s = e === "failed", c = e === "canceled", l = e === "expired", u = s || c || l, d = o ? 2 : 1, f = t === "card" ? "Released to your card issuer." : t === "wallet" ? "Delivered to your wallet." : "Transferred to your bank.", p = o ? "Payout sent" : c ? "Withdrawal canceled" : s ? a === "card" ? "Payout declined" : "Payout not completed" : l ? "Request expired" : e === "unknown" ? "Checking payout status" : n ? "Reviewing payout" : t === "card" ? "Sending to card" : t === "wallet" ? "Sending to wallet" : "Sending to bank", m = o ? f : c ? "Stopped before the payout was sent." : s ? a === "card" ? "This card doesn’t support payouts." : a === "provider" ? "The payment provider couldn’t complete this transfer." : "The payout couldn’t be completed." : l ? "No confirmation received in time." : e === "unknown" ? "Waiting for a status update from the provider." : n ? "You can still cancel before it’s sent." : t === "card" ? "Waiting for your bank to post the funds." : t === "wallet" ? `Transferring${r ? ` to ${r}` : " to your wallet"}.` : `Transferring${r ? ` to ${r}` : " to your bank"}.`, h = o ? r ? `Sent to ${r}` : "Payout complete" : u ? "Returned to your balance" : r ? `Arrives at ${r}` : t === "card" ? "Arrives on your card" : t === "wallet" ? "Arrives in your wallet" : "Arrives in your bank", g = o ? "Your withdrawal is complete." : u ? b ? `${b} available again.` : "Available again." : i ? km(i) : t === "bank" ? "Usually 1–2 business days." : "Timing depends on your provider.", _ = [
		{
			title: "Withdrawal requested",
			detail: o ? "Submitted and approved." : u ? "Request received." : n ? "Reserved from your playable balance." : "Approved and reserved from your balance."
		},
		{
			title: p,
			detail: m
		},
		{
			title: h,
			detail: g
		}
	];
	return /* @__PURE__ */ (0, X.jsx)("ol", {
		className: "grid",
		"aria-label": "Withdrawal status",
		children: _.map((e, t) => {
			let n = o || t < d || u && t === 2 ? "complete" : t === d ? s ? "failed" : c ? "canceled" : l ? "expired" : "current" : u ? "unreached" : "upcoming";
			return /* @__PURE__ */ (0, X.jsx)(Vu, {
				title: e.title,
				detail: e.detail,
				state: n,
				current: n === "current",
				connector: t < _.length - 1
			}, `${t}-${e.title}`);
		})
	});
}
function km(e) {
	let t = e.toLowerCase();
	return t.startsWith("up to") ? `Expected within ${t.slice(6)}.` : t.startsWith("after") ? `Arrives ${t}.` : `Arrives in ${t}.`;
}
function Am({ status: e, method: t, amount: n, currency: r, onChooseAnother: i, delayed: a = !1, onViewTransactions: o, onContactSupport: s, transaction: c, onCancel: l, onCheckCancel: u, locale: d = "en-GB", showActions: f = !0, direction: p = "deposit", card3ds: Zc = !1 }) {
	let m = Bu[d], h = p === "withdrawal", g = (0, _.useRef)(null), v = c?.chargeState === "charged", y = c?.chargeState === "not_charged", b = t?.flow === "blik" || !t?.flow && c?.method === "BLIK", x = t?.name ?? c?.method ?? "your provider", S = Zc && c?.declineReason === "card" ? "Declined by your card issuer" : c?.declineReason === "bank" ? m.declinedBankTitle : c?.declineReason === "funds" ? m.declinedFundsTitle : c?.declineReason === "card" ? m.declinedCardTitle : c?.declineReason === "provider" ? m.declinedProviderTitle : c?.declineReason === "technical" ? m.declinedTechnicalTitle : m.failedTitle, C = c?.declineReason === "bank" ? m.declinedBankBody : c?.declineReason === "funds" ? m.declinedFundsBody : c?.declineReason === "card" ? m.declinedCardBody : c?.declineReason === "provider" ? m.declinedProviderBody : c?.declineReason === "technical" ? m.declinedTechnicalBody : m.failedGenericBody, w = t?.flow === "card" ? Zc ? "Confirming with your bank. Please don't pay again." : "Confirming with your bank. Please don't pay again yet." : t?.flow === "wallet" ? `Confirming with ${x}. Please don't pay again yet.` : m.checkingBody, T = e === "success" ? "success" : e === "failed" ? "error" : e === "canceled" || e === "expired" ? "neutral" : "warning", E = !h && (t?.flow === "blik" || Zc && t?.flow === "card") && e === "pending" && !a, [D, O] = (0, _.useState)(Zc ? 95 : 120);
	(0, _.useEffect)(() => {
		g.current?.focus({ preventScroll: !0 });
	}, [e]), (0, _.useEffect)(() => {
		if (!E) return;
		let e = c?.createdAt ? Date.parse(c.createdAt) : NaN, t = c?.expiresAt ? Date.parse(c.expiresAt) : Number.isFinite(e) ? e + yp : Date.now() + yp, n = () => O(Math.max(0, Math.ceil((t - Date.now()) / 1e3)));
		n();
		let r = window.setInterval(n, 1e3);
		return () => window.clearInterval(r);
	}, [
		E,
		c?.id,
		c?.expiresAt,
		c?.createdAt
	]);
	let k = `${String(Math.floor(D / 60)).padStart(2, "0")}:${String(D % 60).padStart(2, "0")}`, A = pp(n, r), j = h ? c?.destination ?? t?.name ?? "—" : t?.name ?? "—", M = e === "failed" || e === "canceled" || e === "expired", N = h ? `${A} withdrawal` : `${e === "success" ? "+" : ""}${A} deposit`, P = h ? {
		pending: c?.cancelable ? `In review. ${c?.eta ? km(c.eta) : "You can still cancel it."}` : `Sent to ${j}. ${c?.eta ? km(c.eta) : "Processing settlement."}`,
		success: `Sent to ${j}. ${c?.eta ? km(c.eta) : "Funds should appear shortly."}`,
		failed: c?.declineReason === "card" ? "Card can't receive payouts. Full amount returned to your balance." : c?.declineReason === "provider" ? "Payout couldn't be processed. Full amount returned to your balance." : "Withdrawal unsuccessful. Full amount returned to your balance.",
		canceled: "Withdrawal canceled. Full amount returned to your balance.",
		expired: "Withdrawal expired. Full amount returned to your balance.",
		unknown: "Checking payout status. Your funds are safe."
	}[e] : {
		pending: a ? "Taking longer than usual. Please don't try again yet." : t?.flow === "card" ? "Complete 3D Secure in your banking app." : t?.flow === "bank" ? "Confirm the transfer in your bank to finish." : t?.flow === "wallet" ? `Waiting for ${x} to confirm.` : void 0,
		success: "Added to your balance.",
		failed: v ? "Deposit not credited." : y ? `${S}. You weren't charged.` : `${S}. ${C}`,
		canceled: y ? "Deposit canceled. You weren't charged." : "Deposit canceled before completion.",
		expired: y ? b ? "BLIK code expired. You weren't charged." : "Confirmation timed out. You weren't charged." : b ? "Your BLIK code expired before approval." : "Confirmation wasn't completed in time.",
		unknown: w
	}[e];
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		className: "grid gap-4",
		children: [
			/* @__PURE__ */ (0, X.jsxs)("p", {
				role: "status",
				className: "sr-only",
				children: [N, P ? `. ${P}` : ""]
			}),
			/* @__PURE__ */ (0, X.jsxs)("div", {
				className: "flex flex-col items-center pt-2 text-center",
				children: [
					/* @__PURE__ */ (0, X.jsx)(kf, {
						tone: T,
						icon: e === "pending" || e === "unknown" ? ye : e === "canceled" ? lt : void 0
					}),
					/* @__PURE__ */ (0, X.jsx)("h2", {
						ref: g,
						tabIndex: -1,
						"aria-describedby": E ? "blik-approval-countdown" : void 0,
						className: "mt-3 type-title-2 font-bold text-foreground tabular-nums outline-none",
						children: N
					}),
					/* @__PURE__ */ (0, X.jsxs)("div", {
						className: "mt-1.5 flex min-h-[40px] flex-col items-center justify-start",
						children: [E ? /* @__PURE__ */ (0, X.jsxs)("p", {
							id: "blik-approval-countdown",
							className: "max-w-[32ch] type-subheadline text-muted-foreground",
							children: [
								Zc && t?.flow === "card" ? "Approve payment in your bank app" : "Approve in your bank app ·",
								" ",
								/* @__PURE__ */ (0, X.jsx)("span", {
									className: Zc && t?.flow === "card" ? "ml-1 font-semibold text-foreground tabular-nums" : "font-semibold text-foreground tabular-nums",
									children: k
								})
							]
						}) : P ? /* @__PURE__ */ (0, X.jsx)("p", {
							className: "max-w-[32ch] type-subheadline text-pretty text-muted-foreground",
							children: P
						}) : null, !h && e === "pending" && y ? /* @__PURE__ */ (0, X.jsx)("p", {
							className: "type-caption-1 mt-1 text-muted-foreground font-normal",
							children: a ? "No charge confirmed yet — still checking." : "Not charged yet — updates automatically."
						}) : null]
					})
				]
			}),
			!h && v && e !== "success" && /* @__PURE__ */ (0, X.jsx)(Af, {
				tone: "warning",
				title: m.chargedWarningTitle,
				children: m.chargedWarningBody
			}),
			/* @__PURE__ */ (0, X.jsx)(Tm, {
				statusTab: /* @__PURE__ */ (0, X.jsx)(X.Fragment, { children: h ? /* @__PURE__ */ (0, X.jsx)(Om, {
					status: e,
					flow: t?.flow,
					cancelable: c?.cancelable,
					destination: c?.destination,
					eta: c?.eta,
					declineReason: c?.declineReason,
					amountLabel: A
				}) : /* @__PURE__ */ (0, X.jsx)(Hu, {
					kind: "fiat",
					status: e,
					method: t?.name,
					flow: t?.flow,
					card3ds: Zc,
					declineReason: c?.declineReason,
					chargeState: c?.chargeState,
					locale: d,
					delayed: a
				}) }),
				detailsTab: /* @__PURE__ */ (0, X.jsxs)(Sf, {
					variant: "bare",
					children: [
						M && (h || v || y) && /* @__PURE__ */ (0, X.jsx)($, {
							label: h ? "Balance" : "Charged",
							value: h ? "Returned to balance" : v ? A : pp(0, r),
							emphasis: !0
						}),
						/* @__PURE__ */ (0, X.jsx)($, {
							label: h ? "Destination" : m.method,
							value: j
						}),
						e === "success" && c?.bonusAwarded ? /* @__PURE__ */ (0, X.jsx)($, {
							label: `${c.bonusLabel ?? "Bonus"} added`,
							value: `+${pp(c.bonusAwarded, r)}`,
							positive: !0
						}) : null,
						e === "success" && c?.oneClickSaved ? /* @__PURE__ */ (0, X.jsx)($, {
							label: "BLIK 1-Click",
							value: "Saved"
						}) : null,
						h && !M && c?.eta && /* @__PURE__ */ (0, X.jsx)($, {
							label: "Arrives",
							value: c.eta
						}),
						c && !M && /* @__PURE__ */ (0, X.jsx)($, {
							label: "Fee",
							value: c.fee === null || c.fee === void 0 ? "Calculated by provider" : c.fee === 0 ? "No fee" : pp(c.fee, r)
						}),
						c && /* @__PURE__ */ (0, X.jsx)($, {
							label: m.date,
							value: Wp(c.createdAt, d)
						}),
						!h && e === "pending" && c?.expiresAt && !E && /* @__PURE__ */ (0, X.jsx)($, {
							label: "Expires",
							value: Wp(c.expiresAt, d)
						}),
						c && /* @__PURE__ */ (0, X.jsx)($, {
							label: m.reference,
							value: /* @__PURE__ */ (0, X.jsx)(Dm, {
								inline: !0,
								reference: c.reference,
								copy: m
							})
						})
					]
				})
			}, e),
			f && e === "pending" && /* @__PURE__ */ (0, X.jsxs)("div", {
				className: "grid gap-2",
				children: [(h && e === "pending" || c?.cancelable) && l && u ? /* @__PURE__ */ (0, X.jsxs)("div", {
					className: "grid gap-2",
					children: [/* @__PURE__ */ (0, X.jsx)(wm, {
						visible: !0,
						variant: h ? "primary" : "danger",
						size: "lg",
						direction: p,
						amountLabel: A,
						destinationLabel: j,
						onCheck: u,
						onConfirm: l,
						locale: d
					}), s && /* @__PURE__ */ (0, X.jsx)(tf, {
						label: m.contactSupport,
						variant: "secondary",
						onClick: s
					})]
				}) : s && /* @__PURE__ */ (0, X.jsx)(tf, {
					label: m.contactSupport,
					onClick: s
				}), !h && a && c && o && /* @__PURE__ */ (0, X.jsx)(ef, {
					variant: "secondary",
					onClick: o,
					children: m.viewTransaction
				})]
			}),
			f && (e === "success" || e === "unknown") && c && o && /* @__PURE__ */ (0, X.jsx)(ef, {
				variant: "secondary",
				onClick: o,
				children: m.viewTransaction
			}),
			f && e === "success" && /* @__PURE__ */ (0, X.jsx)(ef, {
				variant: "secondary",
				onClick: i,
				children: h ? "Make another withdrawal" : m.anotherDeposit
			}),
			f && M && /* @__PURE__ */ (0, X.jsx)(ef, {
				variant: "secondary",
				onClick: i,
				children: m.chooseMethod
			}),
			f && (e === "failed" || e === "expired") && s && /* @__PURE__ */ (0, X.jsx)(tf, {
				label: m.contactSupport,
				onClick: s
			})
		]
	});
}
function jm() {
	let [e, t] = (0, _.useState)(() => typeof window < "u" ? window.matchMedia("(pointer: fine)").matches : !0);
	return (0, _.useEffect)(() => {
		let e = window.matchMedia("(pointer: fine)"), n = (e) => t(e.matches);
		return e.addEventListener("change", n), () => e.removeEventListener("change", n);
	}, []), e;
}
function Mm({ initialMethod: e = null, initialStatus: t = "idle", initialDelayed: n = !1, initialChargeState: r, initialDeclineReason: i, initialTransactions: a, initialBalance: o, initialBlikCode: s = "", initialView: c = "deposit", initialHistoryState: l = "ready", initialDetailTransaction: u = null, initialMode: d = "deposit", initialSavedCards: f = bp, initialHistoryFilter: p, initialRedirecting: m = !1, bonusOffer: h, initialBonusOptedIn: g = !1, activeBonus: v, licenseMode: y, platform: b, kycStatus: x = "verified", initialKycStep: S, kycFailureReason: C, initialKycData: w, dailyDepositLimit: T, weeklyDepositLimit: E, monthlyDepositLimit: D, initialCardBlock: O = null, providerIssues: k, onBonusOptInChange: A, onBonusTerms: j, onReturnToGame: M, onContactSupport: N, onCancelDeposit: P, onCheckCancelDeposit: F, hideComplianceFooter: ee = !1, headerMethodLogo: ye = !1, card3dsShowcase: se3 = !1, hidePendingSupport: xe2 = !1, expandCancelablePending: xe3 = !1 } = {}) {
	let te = b ?? (e === "googlepay" ? "android" : "ios"), ne = jm(), I = y ?? (e === "paysafecard" || e === "trustly" || e === "skrill" || e === "neteller" || (d === "withdrawal" || t !== "idle") && e === "card" ? "international" : "pl-licensed"), [re, L] = (0, _.useState)(x), [ie, ae] = (0, _.useState)(g), oe = (e) => {
		ae(e), A?.(e);
	}, [se, R] = (0, _.useState)(!!S), [ce, le] = (0, _.useState)(!1), [ue, de] = (0, _.useState)(O), [z, fe] = (0, _.useState)(!1), [me, ge] = (0, _.useState)(() => w ? {
		fullName: "",
		pesel: "",
		docType: "id-card",
		bankName: "",
		iban: "",
		...w
	} : null), [ve, be] = (0, _.useState)(!1), [xe, Se] = (0, _.useState)(!1), [Ce, B] = (0, _.useState)(!1), we = xe && !Ce, [V, Ee] = (0, _.useState)(e?.startsWith("withdraw-") ? "withdrawal" : d), [Oe, ke] = (0, _.useState)(!1), [Ae, je] = (0, _.useState)(!1), Me = (0, _.useRef)(null), Pe = () => {
		ke(!1), je(!1);
	}, Ie = (e) => {
		let t = e.currentTarget.scrollTop;
		ke(t > 4), je(t > 40);
	}, [Re, ze] = (0, _.useState)(!0), [Be, Ve] = (0, _.useState)(f), [He, Ue] = (0, _.useState)(() => {
		let e = f.filter((e) => !e.expired);
		return (e.find((e) => e.lastUsed) ?? e[0])?.id ?? null;
	}), [We, Ge] = (0, _.useState)(!1), [Ke, Je] = (0, _.useState)(""), [Ye, Xe] = (0, _.useState)(!1), [Ze, Qe] = (0, _.useState)(!1), [$e, et] = (0, _.useState)(!1), [nt, rt] = (0, _.useState)(!1), [it, at] = (0, _.useState)(null), [ot, ct] = (0, _.useState)(() => [
		...f.map((e) => ({
			id: `dest-${e.id}`,
			methodId: "card",
			title: `${e.brand} •••• ${e.last4}`,
			subtitle: `Exp ${e.expiry}${e.issuer ? ` · ${e.issuer}` : ` · ${e.holder}`}`,
			disabled: !!e.expired,
			statusLabel: e.expired ? "Expired" : void 0
		})),
		{
			id: "dest-elixir-1",
			methodId: "express-elixir",
			title: "mBank",
			subtitle: "PL61 •••• •••• 2874"
		},
		{
			id: "dest-bank-1",
			methodId: "bank-transfer",
			title: "mBank",
			subtitle: "PL61 •••• •••• 2874"
		}
	]), [lt, ut] = (0, _.useState)(null), [dt, ft] = (0, _.useState)(!1), [pt, mt] = (0, _.useState)(null), [ht, gt] = (0, _.useState)(""), [_t, vt] = (0, _.useState)(""), [yt, bt] = (0, _.useState)(!1), [H, xt] = (0, _.useState)("PLN"), [St, Ct] = (0, _.useState)(s), [wt, Tt] = (0, _.useState)(""), [Et, Dt] = (0, _.useState)(e), [Ot, kt] = (0, _.useState)(!0), [U, At] = (0, _.useState)(t), [jt, Mt] = (0, _.useState)("idle"), [Nt, Pt] = (0, _.useState)(c), [Ft, It] = (0, _.useState)(l), Lt = t !== "idle", [Rt, zt] = (0, _.useState)(() => a ?? (Lt ? [{
		id: 1,
		reference: "TXN-4F82B1C9",
		createdAt: (/* @__PURE__ */ new Date()).toISOString(),
		method: e === "card" ? "Card" : "BLIK",
		destination: se3 && e === "card" ? "Visa •••• 4242" : void 0,
		amount: 100,
		fee: 0,
		currency: "PLN",
		status: t,
		delayed: n,
		chargeState: t === "success" ? "charged" : r,
		declineReason: i,
		bonusAwarded: t === "success" && h && g && !v && _p(h, 100) || void 0,
		bonusLabel: t === "success" && h && g && !v ? h.kind === "freebet" ? "Freebet" : "Bonus" : void 0,
		cancelable: t === "pending" && !!(P && F),
		expiresAt: (e === "blik" || se3 && e === "card") && t === "pending" ? new Date(Date.now() + (se3 ? 95e3 : yp)).toISOString() : void 0
	}] : [])), W = (0, _.useRef)(Rt);
	(0, _.useEffect)(() => {
		W.current = Rt;
	}, [Rt]);
	let Bt = (o ?? 0) + Rt.filter((e) => e.currency === H).reduce((e, t) => {
		let n = t.direction === "withdrawal" && (t.status === "pending" || t.status === "unknown"), r = t.status === "success";
		return t.direction === "withdrawal" ? r || n ? e - t.amount - (t.fee ?? 0) : e : r ? e + t.amount : e;
	}, 0), [Vt, G] = (0, _.useState)(Lt ? 1 : null), [Ht, Ut] = (0, _.useState)(u), Wt = (0, _.useRef)(Lt ? 1 : null);
	(0, _.useEffect)(() => {
		Wt.current = Vt;
	}, [Vt]);
	let Gt = (0, _.useRef)(Math.max(+!!Lt, ...(a ?? []).map((e) => e.id))), Kt = (0, _.useRef)(/* @__PURE__ */ new Map());
	(0, _.useEffect)(() => {
		let e = Kt.current;
		return () => {
			e.forEach((e) => clearTimeout(e)), e.clear();
		};
	}, []);
	let [qt, Jt] = (0, _.useState)(null), [Yt, Xt] = (0, _.useState)(!1), [Zt, Qt] = (0, _.useState)(null), $t = (e) => {
		Qt(e), window.setTimeout(() => {
			Qt((t) => t === e ? null : t);
		}, 3e3);
	}, en = (e) => {
		N ? N(e) : (Xt(!1), Jt(e));
	}, tn = (e) => e.expiresAt ? Date.parse(e.expiresAt) : e.method === "BLIK" ? Date.parse(e.createdAt) + yp : NaN, nn = Rt.some((e) => e.status === "pending" && Number.isFinite(tn(e)));
	(0, _.useEffect)(() => {
		if (!nn) return;
		let e = window.setInterval(() => {
			let e = Date.now(), t = W.current.filter((t) => t.status === "pending" && Number.isFinite(tn(t)) && tn(t) <= e);
			if (t.length === 0) return;
			let n = t.map((e) => e.id);
			zt((e) => e.map((e) => n.includes(e.id) && e.status === "pending" ? {
				...e,
				status: "expired",
				cancelable: !1
			} : e)), Wt.current !== null && n.includes(Wt.current) && At("expired");
		}, 1e3);
		return () => window.clearInterval(e);
	}, [nn]);
	let [rn, an] = (0, _.useState)(d === "withdrawal" || e?.startsWith("withdraw-") ? "" : "100"), [on, sn] = (0, _.useState)(Sp), [cn, ln] = (0, _.useState)(!1), [un, dn] = (0, _.useState)(!1), [K, fn] = (0, _.useState)(null), [pn, mn] = (0, _.useState)("collapsed"), hn = Rt.filter((e) => e.direction !== "withdrawal" && e.status === "success"), gn = new Set(hn.map((e) => Rp[e.method]).filter((e) => !!e)), _n = hn.length > 0, vn = Be.some((e) => !e.expired), yn = V === "withdrawal" ? I === "pl-licensed" ? rm.filter((t) => t.id !== "card" || vn || e === "card") : nm.filter((t) => t.regions?.includes("PL") && (gn.has(t.id) || t.id === "card" && (vn || e === "card"))) : tm.fiat.filter((e) => e.regions?.includes("PL")).filter((e) => I !== "pl-licensed" || kp.has(e.id)).map((e) => I === "pl-licensed" && jp[e.id] ? {
		...e,
		detail: jp[e.id],
		feeRate: 0
	} : e), q = yn.find((e) => e.id === Et);
	(0, _.useEffect)(() => {
		let e = q?.flow === "bank" || m && U !== "idle";
		if (U === "idle" || !e) Mt("idle");
		else if (U === "pending" && jt === "idle") {
			if (Mt("active"), m) return;
			let e = setTimeout(() => Mt("done"), 2200);
			return () => clearTimeout(e);
		}
	}, [
		U,
		q?.flow,
		jt,
		m
	]);
	let bn = im("PL", I, te), xn = Rt.filter((e) => e.direction !== "withdrawal" && e.status === "success" && tm.fiat.some((t) => t.name === e.method && (t.regions?.includes("PL") ?? !0) && (I !== "pl-licensed" || kp.has(t.id)))).sort((e, t) => Date.parse(t.createdAt) - Date.parse(e.createdAt)), Sn = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), Cn = Rt.filter((e) => e.direction !== "withdrawal" && e.status === "success" && e.currency === H && e.createdAt.slice(0, 10) === Sn).reduce((e, t) => e + t.amount, 0), wn = T === void 0 ? void 0 : Math.max(0, T - Cn), Tn = /* @__PURE__ */ new Date(), En = new Date(Tn);
	En.setHours(0, 0, 0, 0), En.setDate(Tn.getDate() - (Tn.getDay() + 6) % 7);
	let Dn = new Date(Tn.getFullYear(), Tn.getMonth(), 1), On = (e) => Rt.filter((t) => t.direction !== "withdrawal" && t.status === "success" && t.currency === H && Date.parse(t.createdAt) >= e.getTime()).reduce((e, t) => e + t.amount, 0), kn = E === void 0 ? void 0 : Math.max(0, E - On(En)), An = D === void 0 ? void 0 : Math.max(0, D - On(Dn)), jn = (e) => {
		let t = Math.max(0, e.getTime() - Tn.getTime());
		return {
			days: Math.floor(t / 864e5),
			hours: Math.floor(t % 864e5 / 36e5),
			mins: Math.floor(t % 36e5 / 6e4)
		};
	}, Mn = new Date(Tn);
	Mn.setHours(24, 0, 0, 0);
	let Nn = jn(Mn), Pn = Nn.hours > 0 ? `${Nn.hours}h ${Nn.mins}m` : `${Nn.mins}m`, Fn = new Date(En);
	Fn.setDate(En.getDate() + 7);
	let In = jn(Fn), Ln = `Resets in ${In.days}d ${In.hours}h on Monday`, Rn = `Resets in ${jn(new Date(Tn.getFullYear(), Tn.getMonth() + 1, 1)).days}d on the 1st`, J = xn.find((e) => e.id === K?.id), zn = J ? tm.fiat.find((e) => e.name === J.method && (e.regions?.includes("PL") ?? !0)) : void 0, Bn = I === "pl-licensed" && re !== "verified", Vn = Np(zn, "deposit", I), Hn = Bn ? {
		...Vn,
		max: Math.min(Vn.max, 5e3)
	} : Vn, Un = K && J ? Number(Kd(K.amount, "pl-PL", Rd(J.currency)) || "0") : 0, Wn = K && J ? RegExp(`^\\d+(?:\\.\\d{0,${Rd(J.currency)}})?$`).test(Kd(K.amount, fp, Rd(J.currency))) : !1, Gn = wn !== void 0 && Un > wn + 1e-4, Kn = wn === void 0 ? Hn.max : Math.min(Hn.max, wn), qn = Un < Hn.min || Un > Hn.max || Gn, Jn = Wn && !qn && Un > 0, Yn = Pp(zn, "deposit", I), Xn = J && Jn && Yn !== void 0 ? zd(Un * Yn, Rd(J.currency)) : 0, Zn = J && zn && Jn && Yn !== void 0 ? Ud(Un + Xn, J.currency, fp) : null, Qn = !!(J && zn?.flow === "card" && Be.some((e) => !e.expired && e.verified && J.destination?.endsWith(e.last4))), $n = !!(K && zn && (zn.flow === "card" ? Qn || K.cvc.length === 3 : zn.flow === "blik" ? we || K.code.length === 6 : zn.flow !== "bank" || K.bank)), er = !Jn || !$n, tr = Jn && h && !v && ie && !h.lockedReason ? _p(h, Un) : 0, nr = zn ? vm(zn, Zn) : "Deposit", rr = Kd(rn, fp, Rd(H)), ir = Number(rr || "0"), ar = RegExp(`^\\d+(?:\\.\\d{0,${Rd(H)}})?$`).test(rr), { min: or, max: sr } = Np(q, V, I), cr = V === "deposit" && Bn ? Math.min(sr, 5e3) : sr, lr = Pp(q, V, I), ur = q && lr !== void 0 ? zd(ir * lr, Rd(H)) : 0, dr = ir + ur, fr = Math.min(cr, zd(lr === void 0 || lr >= 1 ? 0 : Math.max(0, Bt) / (1 + lr), Rd(H))), pr = v ? v.offer.wageringBasis === "bonus" ? v.bonusAmount * v.offer.wageringMultiplier : (v.bonusAmount + v.depositAmount) * v.offer.wageringMultiplier : 0, mr = v ? Math.max(0, pr - v.contributed) : 0, hr = wp(Hn.min, Kn), gr = V === "withdrawal" && U === "idle" && (!_n && !(o && o > 0) || Bt <= 0), _r = ar && ir >= or && ir <= cr && (V !== "deposit" || wn === void 0 || ir <= wn + 1e-4) && (V !== "withdrawal" || dr <= Bt + 1e-4), vr = rn.length === 0 ? null : ar ? ir < or ? `The minimum is ${Ud(or, H, fp)}.` : ir > cr ? `The maximum is ${Ud(cr, H, fp)}.` : V === "deposit" && wn !== void 0 && ir > wn + 1e-4 ? `Exceeds your daily deposit limit (${Ud(wn, H, fp)} left).` : V === "withdrawal" && dr > Bt + 1e-4 ? "Amount plus fee exceeds your available balance." : null : `Enter an amount with up to ${Rd(H)} decimal places.`, yr = [...Be.filter((e) => !e.expired && e.lastUsed), ...Be.filter((e) => !e.expired && !e.lastUsed)], br = Be.filter((e) => e.expired), xr = yr.find((e) => e.id === He) ?? yr[0] ?? null, Sr = !!xr && !We, Cr = Sr ? !!xr?.verified || Ke.length === 3 : $p(on.number) && em(on.expiry) && on.cvc.length === 3 && on.holder.trim().length >= 2, wr = $p(on.number), Tr = () => {
		Pe(), Dt(null), At("idle"), sn(Sp), ln(!1), Je(""), Ge(!1), Xe(!1), Qe(!1), rt(!1), at(null), fn(null), Ct(""), B(!1), Tt(""), G(null);
	}, Er = (e) => {
		Pe(), Dt(e), V === "withdrawal" && (an(""), ft(!1), mt(null), ut(null), gt("")), (e === "blik" || e === "bank-transfer" || e === "p24" || e === "trustly" || e === "paysafecard") && xt("PLN"), Ct(""), B(!1), Tt(""), At("idle"), ln(!1), sn(Sp), Je(""), Ge(!1), Xe(!1), Qe(!1), rt(!1), at(null), fn(null);
	}, Dr = () => {
		if (!q || !_r || V === "withdrawal" || q.flow === "blik" && !we && St.length !== 6 || q.flow === "bank" && !wt) return;
		if (q.flow === "card" && !Cr) {
			ln(!0);
			let e = Sr ? "saved-card-cvc" : $p(on.number) ? em(on.expiry) ? on.cvc.length === 3 ? "card-holder" : "card-cvc" : "card-expiry" : "card-number";
			document.getElementById(e)?.dataset?.noFocus;
			return;
		}
		At("pending");
		let e = ++Gt.current, t = zp(rn, q, H, or, cr, lr), n = Bp(on.number), r = fm(n) === "Mastercard" ? "Mastercard" : "Visa", i = n.slice(-4), a = Sr && xr ? `${xr.brand} •••• ${xr.last4}` : `${r} •••• ${i}`, o = Sr && xr ? xr.id : null, s = q.flow === "card" && !Sr && un && Be.length < 10 ? {
			id: `card-${crypto.randomUUID().slice(0, 8)}`,
			brand: r,
			last4: i,
			expiry: on.expiry,
			holder: on.holder.trim(),
			lastUsed: !0
		} : null, c = q.flow === "blik" && !we && ve, l = h && !v && ie && !h.lockedReason ? _p(h, ir) : 0;
		if (zt((n) => [{
			id: e,
			reference: `TXN-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
			createdAt: (/* @__PURE__ */ new Date()).toISOString(),
			method: q.name,
			amount: ir,
			fee: t?.fee ?? null,
			currency: H,
			status: "pending",
			destination: q.flow === "card" ? a : void 0,
			chargeState: "unknown",
			cancelable: !0,
			expiresAt: q.flow === "blik" ? new Date(Date.now() + yp).toISOString() : void 0,
			bonusAwarded: l > 0 ? l : void 0,
			bonusLabel: h?.kind === "freebet" ? "Freebet" : "Bonus",
			oneClickSaved: c || void 0
		}, ...n]), G(e), Wt.current = e, q.flow === "blik" || q.flow === "card" || q.flow === "bank" || q.flow === "wallet") {
			let t = q.flow === "blik" && !we && St === "111111", r = q.flow === "blik" ? !we && St === "000000" ? "failed" : "success" : q.flow === "card" && !Sr && n === "4000000000000002" ? "failed" : "success", i = setTimeout(() => {
				!t && Wt.current === e && At(r), !t && r === "success" && c && Se(!0), !t && r === "success" && (s ? (Ve((e) => [s, ...e.map((e) => ({
					...e,
					lastUsed: !1
				}))]), Ue(s.id), Ge(!1), ct((e) => [{
					id: `dest-${s.id}`,
					methodId: "card",
					title: `${s.brand} •••• ${s.last4}`,
					subtitle: `Exp ${s.expiry} · ${s.holder}`
				}, ...e])) : o && Ve((e) => e.map((e) => ({
					...e,
					lastUsed: e.id === o
				})))), zt((n) => n.map((n) => n.id === e && n.status === "pending" ? t ? {
					...n,
					delayed: !0
				} : {
					...n,
					status: r,
					cancelable: !1,
					chargeState: r === "success" ? "charged" : "not_charged"
				} : n)), Kt.current.delete(e);
			}, t ? 5e3 : 4e3);
			Kt.current.set(e, i);
		}
		Ct(""), sn(Sp), Je(""), ln(!1);
	}, Or = q && V === "withdrawal" ? [{
		id: q.id,
		name: q.name,
		description: q.detail,
		eta: q.eta ?? "",
		feeRate: I === "pl-licensed" ? 0 : q.feeRate ?? Mp[q.id] ?? 0,
		icon: q.Icon ?? st,
		brand: q.id === "blik" ? "blik" : q.id === "revolut" ? "revolut" : q.flow === "card" ? "card" : void 0,
		flow: q.flow === "card" ? "card" : q.flow === "wallet" ? "wallet" : "bank"
	}] : [], kr = () => {
		if (q) {
			if (q.flow === "card") {
				if (!wr) {
					ln(!0), mt("Check the card number before saving.");
					return;
				}
				let e = Bp(on.number), t = fm(e) ?? "Card", n = `dest-card-${crypto.randomUUID().slice(0, 8)}`;
				ct((r) => [...r, {
					id: n,
					methodId: q.id,
					title: `${t} •••• ${e.slice(-4)}`,
					subtitle: "Verified payout card"
				}]), ut(n), bt(!1);
			} else if (q.flow === "wallet") {
				let e = _t.trim();
				if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) {
					mt("Enter the wallet email you used to deposit.");
					return;
				}
				let t = `dest-wallet-${crypto.randomUUID().slice(0, 8)}`;
				ct((n) => [...n, {
					id: t,
					methodId: q.id,
					title: q.name,
					subtitle: e
				}]), ut(t);
			} else {
				if (!wt) {
					mt("Choose your bank.");
					return;
				}
				if (!Id(ht, I === "pl-licensed")) {
					mt(I === "pl-licensed" ? "Enter a valid Polish IBAN (PL followed by 26 digits)." : "Enter a valid IBAN (PL 28 chars or DE 22 chars).");
					return;
				}
				let e = `dest-bank-${crypto.randomUUID().slice(0, 8)}`, t = dm.find((e) => e.id === wt)?.name ?? "Bank account";
				ct((n) => [...n, {
					id: e,
					methodId: q.id,
					title: t,
					subtitle: pm(ht)
				}]), ut(e);
			}
			ft(!1), mt(null), ln(!1), sn(Sp), gt(""), vt("");
		}
	}, Ar = () => {
		mt(null), ln(!1), sn(Sp), gt(""), vt(""), Tt(""), ft(!0);
	}, jr = () => {
		ft(!1), mt(null), ln(!1), sn(Sp), gt(""), vt(""), Tt("");
	}, Mr = (e) => {
		At("pending");
		let t = ++Gt.current, n = q?.id === "bank-transfer" ? 18e3 : 8e3;
		zt((n) => [{
			id: t,
			reference: `TXN-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
			createdAt: (/* @__PURE__ */ new Date()).toISOString(),
			method: e.methodName,
			amount: e.amount,
			fee: e.fee,
			currency: H,
			status: "pending",
			direction: "withdrawal",
			destination: e.destinationTitle,
			eta: q?.eta,
			chargeState: "not_charged",
			cancelable: !0
		}, ...n]), G(t), Wt.current = t;
		let r = setTimeout(() => {
			let e = yt ? "failed" : "success";
			Wt.current === t && At(e), zt((n) => n.map((n) => n.id === t && n.status === "pending" ? {
				...n,
				status: e,
				declineReason: e === "failed" ? yt ? "card" : "provider" : void 0,
				cancelable: !1
			} : n)), Kt.current.delete(t);
		}, n);
		Kt.current.set(t, r);
	}, Nr = async (e) => {
		let t = W.current.find((t) => t.id === e);
		if (t?.status !== "pending" || !t.cancelable || P && (!await P(t) || W.current.find((t) => t.id === e)?.status !== "pending")) return !1;
		let n = Kt.current.get(e);
		return n && (clearTimeout(n), Kt.current.delete(e)), Wt.current === e && At("canceled"), zt((t) => t.map((t) => t.id === e && t.status === "pending" ? {
			...t,
			status: "canceled",
			cancelable: !1
		} : t)), $t(t.direction === "withdrawal" ? `${pp(t.amount + (t.fee ?? 0), t.currency)} returned to your balance.` : "Deposit canceled. You weren't charged."), !0;
	}, Fr = async (e) => {
		let t = W.current.find((t) => t.id === e);
		if (!t) return !1;
		if (F) {
			let n = await F(t);
			return n.id === e && (W.current = W.current.map((t) => t.id === e ? n : t), zt(W.current), Wt.current === e && n.status !== "pending" && At(n.status), n.status === "pending" && n.cancelable === !0 && n.chargeState === "not_charged");
		}
		return t.status === "pending" && t.cancelable === !0;
	}, Ir = () => {
		M?.(), kt(!1);
	}, Lr = (e) => {
		let t = [
			...tm.fiat,
			...rm,
			...nm
		].find((t) => t.name === e.method && (t.regions?.includes("PL") ?? !0));
		t && (Ee(e.direction === "withdrawal" ? "withdrawal" : "deposit"), Dt(t.id), At(e.status), G(e.id), Wt.current = e.id, an(String(e.amount)), xt(e.currency), Ut(null), Pt("deposit"));
	}, Rr = (e) => {
		B(!1), mn("collapsed"), fn((t) => t?.id === e.id ? null : {
			id: e.id,
			cvc: "",
			code: "",
			bank: "",
			amount: String(e.amount),
			attempted: !1
		});
	}, zr = (e) => fn((t) => t && {
		...t,
		amount: t.amount === "0" || t.amount === "" ? e : t.amount + e
	}), Br = () => fn((e) => !e || /[.,]/.test(e.amount) ? e : {
		...e,
		amount: (e.amount === "" ? "0" : e.amount) + ","
	}), Vr = () => fn((e) => e && {
		...e,
		amount: e.amount.slice(0, -1)
	}), Hr = (e, t) => {
		if (!K) return;
		let n = t.flow === "blik" && we, r = t.flow === "card" ? K.cvc.length === 3 : t.flow === "blik" ? n || K.code.length === 6 : t.flow !== "bank" || !!K.bank, i = Np(t, "deposit", I), a = Bn ? {
			...i,
			max: Math.min(i.max, 5e3)
		} : i, o = Pp(t, "deposit", I), s = Number(Kd(K.amount, "pl-PL", Rd(e.currency)) || "0"), c = RegExp(`^\\d+(?:\\.\\d{0,${Rd(e.currency)}})?$`).test(Kd(K.amount, "pl-PL", Rd(e.currency))) && s >= a.min && s <= a.max && (wn === void 0 || s <= wn + 1e-4);
		if (!r || !c) {
			fn({
				...K,
				attempted: !0
			}), document.getElementById(c ? t.flow === "card" ? `repeat-cvc-${e.id}` : t.flow === "blik" ? `repeat-code-${e.id}` : `repeat-bank-${e.id}` : `repeat-amount-${e.id}`)?.dataset?.noFocus;
			return;
		}
		Ee("deposit"), Dt(t.id), an(String(s)), xt(e.currency), Ct(n ? "" : K.code), Tt(K.bank), At("pending");
		let l = ++Gt.current, u = zp(String(s), t, e.currency, a.min, a.max, o), d = h && !v && ie && !h.lockedReason ? _p(h, s) : 0, f = t.flow === "card" ? e.destination : void 0;
		zt((n) => [{
			id: l,
			reference: `TXN-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
			createdAt: (/* @__PURE__ */ new Date()).toISOString(),
			method: t.name,
			amount: s,
			fee: u?.fee ?? null,
			currency: e.currency,
			status: "pending",
			destination: f,
			chargeState: "unknown",
			cancelable: !0,
			expiresAt: t.flow === "blik" ? new Date(Date.now() + yp).toISOString() : void 0,
			bonusAwarded: d > 0 ? d : void 0,
			bonusLabel: h?.kind === "freebet" ? "Freebet" : "Bonus"
		}, ...n]), G(l), Wt.current = l;
		let p = t.flow === "blik" && !n && K.code === "111111", m = t.flow === "blik" && !n && K.code === "000000" ? "failed" : "success", g = setTimeout(() => {
			!p && Wt.current === l && At(m), !p && m === "success" && f && Ve((e) => e.map((e) => ({
				...e,
				lastUsed: `${e.brand} •••• ${e.last4}` === f
			}))), zt((e) => e.map((e) => e.id === l && e.status === "pending" ? p ? {
				...e,
				delayed: !0
			} : {
				...e,
				status: m,
				cancelable: !1,
				chargeState: m === "success" ? "charged" : "not_charged"
			} : e)), Kt.current.delete(l);
		}, p ? 5e3 : 4e3);
		Kt.current.set(l, g), fn(null), Ut(null), Pt("deposit");
	}, Ur = () => {
		It("loading"), window.setTimeout(() => It("ready"), 900);
	}, Z = Rt.find((e) => e.id === Vt), Wr = U === "pending" && !!Z?.delayed, Gr = Bu["en-GB"], Kr = () => {
		At("idle"), ln(!1), q?.flow === "blik" && (Ct(""), window.requestAnimationFrame(() => document.getElementById("blik-code")?.dataset?.noFocus));
	}, qr = q?.flow === "blik" ? Gr.retry : se3 && q?.flow === "card" ? "Try card again" : q?.name ? `Try ${q.name} again` : "Try again", Jr = V === "withdrawal" && U === "pending" ? null : U === "unknown" || U === "success" ? {
		label: Gr.backToGame,
		run: Ir
	} : U === "canceled" ? {
		label: Gr.chooseMethod,
		run: Tr
	} : U === "expired" ? {
		label: V === "withdrawal" ? "Try again" : qr,
		run: Kr
	} : U === "failed" ? V === "withdrawal" ? Z?.declineReason === "provider" && Z ? {
		label: Gr.contactSupport,
		support: !0,
		run: () => en({
			kind: "fiat",
			transaction: Z
		})
	} : {
		label: Gr.chooseMethod,
		run: Tr
	} : Z?.chargeState === "charged" && Z ? {
		label: Gr.contactSupport,
		support: !0,
		run: () => en({
			kind: "fiat",
			transaction: Z
		})
	} : {
		label: qr,
		run: Kr
	} : null, Yr = !!q && U !== "idle", Xr = Rt.filter((e) => e.direction === "withdrawal" && (e.status === "pending" || e.status === "unknown")), Zr = V === "withdrawal" && U === "idle" && !!q, Qr = Nt === "deposit" && V === "withdrawal" && I === "pl-licensed" && re !== "verified" && se, $r = Nt === "transactions" ? "History" : Yr ? V === "withdrawal" ? "Withdrawal" : q?.flow === "blik" ? "BLIK deposit" : "Deposit" : q && U === "idle" ? V === "withdrawal" ? `Withdraw to ${q.name}` : q.name : "Cashier", ei = Yr ? U === "success" ? {
		label: V === "withdrawal" ? "Make another withdrawal" : Gr.anotherDeposit,
		run: Tr
	} : U === "unknown" ? Z ? {
		label: Gr.contactSupport,
		support: !0,
		run: () => en({
			kind: "fiat",
			transaction: Z
		})
	} : null : U === "canceled" ? V === "withdrawal" ? {
		label: Gr.backToGame,
		run: Ir
	} : {
		label: qr,
		run: Kr
	} : U === "expired" ? {
		label: Gr.chooseMethod,
		run: Tr
	} : U === "failed" ? V === "withdrawal" ? Z?.declineReason === "provider" ? {
		label: Gr.chooseMethod,
		run: Tr
	} : Z ? {
		label: Gr.contactSupport,
		support: !0,
		run: () => en({
			kind: "fiat",
			transaction: Z
		})
	} : null : {
		label: Gr.chooseMethod,
		run: Tr
	} : null : null, ti = Yr ? (U === "failed" || U === "expired") && V === "deposit" && Z?.chargeState !== "charged" && Z ? {
		label: Gr.contactSupport,
		support: !0,
		run: () => en({
			kind: "fiat",
			transaction: Z
		})
	} : U === "expired" && V === "withdrawal" ? {
		label: Gr.backToGame,
		run: Ir
	} : null : null, ni = Xr.reduce((e, t) => e + t.amount, 0), ri = Xr.length > 0 ? /* @__PURE__ */ (0, X.jsx)(Of, {
		count: Xr.length,
		totalLabel: Ud(ni, H, fp),
		onClick: () => {
			Pe(), Ee("withdrawal"), Tr();
		}
	}) : null, ii = V === "deposit" && h && !v && ie && !h.lockedReason ? _p(h, ir) : 0, ai = h ? h.kind === "freebet" ? "Freebet" : h.kind === "welcome" || Bt === 0 ? `${h.matchPercent}% first deposit bonus` : h.title ?? "Bonus" : "Bonus", oi = Xr.length > 0 ? /* @__PURE__ */ (0, X.jsxs)("section", {
		"aria-label": "Pending withdrawals",
		className: "grid gap-2",
		children: [/* @__PURE__ */ (0, X.jsx)("h2", {
			"data-section-label": !0,
			className: "type-footnote font-medium text-muted-foreground",
			children: "Pending withdrawals"
		}), /* @__PURE__ */ (0, X.jsx)("div", {
			className: "grid gap-2",
			children: Xr.map((e) => {
				let t = pp(e.amount, e.currency), n = [
					...tm.fiat,
					...rm,
					...nm
				].find((t) => t.name === e.method)?.flow, r = e.cancelable ? "In review" : "Processing", i = e.destination ?? e.method;
				return /* @__PURE__ */ (0, X.jsx)(Em, {
					mode: "home",
					title: `Withdrawal · ${i}`,
					subtitle: Kp(e.createdAt),
					amountText: `\u2212${t}`,
					statusLabel: /* @__PURE__ */ (0, X.jsx)("span", {
						className: "type-caption-1 font-semibold text-warning",
						children: r
					}),
					ringTone: "warning",
					reference: e.reference,
					cancelable: e.status === "pending" && !!e.cancelable,
					direction: "withdrawal",
					expanded: xe3 && e.cancelable ? !0 : void 0,
					amountLabel: t,
					destinationLabel: e.destination ?? e.method,
					onCheckCancel: () => Fr(e.id),
					onCancel: () => Nr(e.id),
					onContactSupport: xe2 ? void 0 : () => en({
						kind: "fiat",
						transaction: e
					}),
					timeline: /* @__PURE__ */ (0, X.jsx)(Om, {
						status: e.status,
						flow: n,
						cancelable: e.cancelable,
						destination: e.destination,
						eta: e.eta
					})
				}, e.id);
			})
		})]
	}) : null, si = wn !== void 0 && wn < or, ci = si ? /* @__PURE__ */ (0, X.jsxs)("div", {
		role: "status",
		className: "type-caption-1 flex items-center gap-2 rounded-control border border-warning/20 bg-warning-surface px-3 py-2 text-warning font-normal",
		children: [/* @__PURE__ */ (0, X.jsx)(Fe, {
			className: "size-3.5 shrink-0 text-warning",
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, X.jsx)("span", {
			className: "min-w-0 tabular-nums",
			children: wn === 0 ? `Daily deposit limit reached (${Ud(0, H, fp)} left today).` : `Only ${Ud(wn, H, fp)} left on your daily limit (below the ${Ud(or, H, fp)} minimum).`
		})]
	}) : null, li = q && _r && lr !== void 0 ? Ud(ir + ur, H, fp) : null, ui = V === "withdrawal" ? q ? "Withdraw" : "Choose a withdrawal method" : q ? vm(q, li) : "Choose a payment method", di = V === "withdrawal" ? !q || !_r || q.flow === "card" && !wr || q.flow === "bank" && !wt : U === "pending" && !Wr || U === "idle" && (!q || si || !_r || q.flow === "card" && !Cr || q.flow === "card" && !!ue || q.flow === "blik" && !we && St.length !== 6 || q.flow === "bank" && !wt);
	if (!Ot) return /* @__PURE__ */ (0, X.jsxs)("main", {
		lang: "en-GB",
		className: "flex min-h-svh flex-col items-center justify-center gap-4 bg-muted/40 px-4 text-foreground",
		children: [/* @__PURE__ */ (0, X.jsx)("h1", {
			className: "type-headline font-semibold",
			children: "Game"
		}), /* @__PURE__ */ (0, X.jsx)(Pr, {
			type: "button",
			onClick: () => kt(!0),
			className: "bg-primary text-primary-foreground hover:bg-primary/90",
			children: "Open payment methods"
		})]
	});
	let Q = Nt === "deposit" && !Zr && !Qr && !q && U === "idle", fi = !ee && (Q || Nt === "transactions" || jt === "active"), pi = Q ? /* @__PURE__ */ (0, X.jsxs)("div", {
		"aria-label": "Cashier sections",
		className: "flex flex-col items-center gap-3",
		children: [/* @__PURE__ */ (0, X.jsxs)("div", {
			"aria-hidden": Ae || void 0,
			inert: Ae || void 0,
			className: Y("flex w-full min-w-0 flex-col items-center text-center transition-opacity duration-150", Ae ? "pointer-events-none opacity-0" : "opacity-100"),
			children: [/* @__PURE__ */ (0, X.jsxs)("button", {
				type: "button",
				onClick: () => ze((e) => !e),
				"aria-label": Re ? "Hide balance" : "Show balance",
				"aria-pressed": !Re,
				className: "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 type-caption-1 font-medium text-muted-foreground transition-colors hover:bg-foreground/[0.04] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
				children: [/* @__PURE__ */ (0, X.jsx)("span", { children: "Balance" }), Re ? /* @__PURE__ */ (0, X.jsx)(De, {
					className: "size-3.5 opacity-75",
					"aria-hidden": "true"
				}) : /* @__PURE__ */ (0, X.jsx)(Te, {
					className: "size-3.5 opacity-75",
					"aria-hidden": "true"
				})]
			}), Re ? /* @__PURE__ */ (0, X.jsx)(of, {
				value: pp(Bt, H),
				size: "hero",
				className: "max-w-full"
			}) : /* @__PURE__ */ (0, X.jsx)("span", {
				className: "type-large-title text-money-secondary font-bold",
				"aria-label": "Balance hidden",
				children: "••••"
			})]
		}), /* @__PURE__ */ (0, X.jsx)(Cm, {
			mode: V,
			onChange: (e) => {
				Ee(e), an(e === "withdrawal" ? "" : "100"), Tr(), Me.current && (Me.current.scrollTop = 0);
			}
		})]
	}) : null;
	return /* @__PURE__ */ (0, X.jsx)("main", {
		lang: "en-GB",
		className: "flex min-h-svh items-center justify-center bg-background p-0 text-foreground sm:p-6",
		children: /* @__PURE__ */ (0, X.jsxs)(Yd, {
			showGlow: Q,
			className: "h-svh rounded-none ring-0 sm:h-[780px] sm:max-h-[calc(100svh-48px)] sm:rounded-sheet dark:sm:ring-1 dark:sm:ring-hairline",
			children: [
				!Zr && !Qr && /* @__PURE__ */ (0, X.jsx)(Zd, {
					title: $r,
					titleVisual: Nt === "deposit" && V === "deposit" && q && (U === "idle" || ye) && q.id !== "bank-transfer" ? se3 && q.id === "card" ? /* @__PURE__ */ (0, X.jsxs)("span", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, X.jsx)(vf, { children: /* @__PURE__ */ (0, X.jsx)(Gf, {
							className: "h-[10px] w-auto shrink-0",
							"aria-hidden": "true"
						}) }), /* @__PURE__ */ (0, X.jsx)("span", {
							className: "type-headline font-semibold tabular-nums",
							children: "•••• 4242"
						})]
					}) : /* @__PURE__ */ (0, X.jsx)(om, {
						method: q,
						variant: "header"
					}) : void 0,
					seamless: Q && !Oe,
					subtitle: /* @__PURE__ */ (0, X.jsx)(Pf, {
						value: pp(Bt, H),
						visible: Re,
						onToggleVisible: () => ze((e) => !e)
					}),
					subtitleHidden: Q && !Ae,
					onBack: Nt === "transactions" ? () => {
						Pe(), Pt("deposit");
					} : q && U === "idle" ? Tr : void 0,
					onClose: Ir,
					className: Oe ? "shadow-[var(--shadow-scrim)]" : void 0,
					leading: Nt === "deposit" && !q && U === "idle" ? /* @__PURE__ */ (0, X.jsxs)("span", {
						className: "relative inline-flex",
						children: [/* @__PURE__ */ (0, X.jsx)(Xd, {
							label: "Transaction history",
							onClick: () => {
								Pe(), Ut(null), Pt("transactions");
							},
							children: /* @__PURE__ */ (0, X.jsx)(qe, {
								className: "size-[15px]",
								"aria-hidden": "true"
							})
						}), Rt.some((e) => e.status === "pending" || e.status === "unknown") ? /* @__PURE__ */ (0, X.jsx)("span", {
							"aria-hidden": "true",
							className: "pointer-events-none absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-warning-solid ring-[1.5px] ring-background"
						}) : null]
					}) : void 0
				}),
				Zt && /* @__PURE__ */ (0, X.jsx)("div", {
					className: "pointer-events-none absolute inset-x-4 top-16 z-30 flex justify-center",
					children: /* @__PURE__ */ (0, X.jsx)(wf, {
						tone: "success",
						title: Zt,
						className: "pointer-events-auto w-full"
					})
				}),
				/* @__PURE__ */ (0, X.jsx)("div", {
					className: "flex min-h-0 flex-1 flex-col",
					children: Nt === "transactions" ? /* @__PURE__ */ (0, X.jsx)("div", {
						onScroll: Ie,
						className: "flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto px-4 py-4",
						children: /* @__PURE__ */ (0, X.jsx)(Qp, {
							transactions: Rt,
							historyState: Ft,
							initialFilter: p,
							onRetry: Ur,
							expandedId: Ht,
							onExpand: Ut,
							onCancelTransaction: (e) => Nr(e.id),
							onCheckCancelTransaction: (e) => Fr(e.id),
							onViewStatus: Lr,
							onContactSupport: (e) => en({
								kind: "fiat",
								transaction: e.transaction
							}),
							onChoosePaymentMethod: () => {
								Pe(), Pt("deposit");
							}
						})
					}) : gr ? /* @__PURE__ */ (0, X.jsx)("div", {
						ref: Me,
						onScroll: Ie,
						className: Y("flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto px-4", Q ? "pb-4 pt-5" : "py-4"),
						children: /* @__PURE__ */ (0, X.jsxs)("div", {
							className: "mx-auto flex min-h-full w-full max-w-[440px] flex-col gap-8",
							children: [
								pi,
								oi,
								/* @__PURE__ */ (0, X.jsx)("div", {
									className: "my-auto w-full pb-4",
									children: /* @__PURE__ */ (0, X.jsx)(jf, {
										icon: /* @__PURE__ */ (0, X.jsx)(st, {
											className: "size-14 text-primary",
											"aria-hidden": "true"
										}),
										title: "Nothing to withdraw yet",
										description: `Your available balance is ${Re ? pp(Math.max(0, Bt), H) : "hidden"}. Once funds are available, you can withdraw them.`,
										action: "Deposit",
										actionVariant: "primary",
										onAction: () => {
											Ee("deposit"), an("100"), Tr();
										}
									})
								})
							]
						})
					}) : q ? U === "idle" ? V === "withdrawal" ? /* @__PURE__ */ (0, X.jsx)("div", {
						className: "flex min-h-0 flex-1 flex-col",
						children: /* @__PURE__ */ (0, X.jsx)($f, {
							variant: "embedded",
							currency: H,
							locale: fp,
							balance: Bt,
							balanceVisible: Re,
							onToggleBalanceVisible: () => ze((e) => !e),
							methods: Or,
							destinations: ot,
							minimum: or,
							maximum: cr,
							selectedDestinationId: lt,
							onSelectDestination: ut,
							winningsTaxThreshold: I === "pl-licensed" ? 2280 : void 0,
							winningsTaxRate: I === "pl-licensed" ? .1 : void 0,
							onAddDestination: q.flow === "card" ? void 0 : Ar,
							onCancelAddDestination: jr,
							addDestinationSlot: dt ? /* @__PURE__ */ (0, X.jsx)(hm, {
								kind: q.flow === "wallet" ? "wallet" : q.flow === "bank" ? "bank" : "card",
								cardDetails: on,
								onCardChange: (e, t) => sn((n) => ({
									...n,
									[e]: t
								})),
								attempted: cn,
								bank: wt,
								onBankChange: Tt,
								iban: ht,
								onIbanChange: gt,
								walletEmail: _t,
								onWalletEmailChange: vt,
								error: pt
							}) : null,
							addDestinationFooter: dt ? (() => {
								let e = q.flow === "wallet" ? "wallet" : q.flow === "bank" ? "bank" : "card", t = e === "bank" ? !!wt && ht.trim().length > 0 : e === "wallet" ? _t.trim().length > 0 : on.number.replace(/\D/g, "").length >= 12;
								return /* @__PURE__ */ (0, X.jsxs)(ef, {
									disabled: !t,
									onClick: kr,
									children: ["Save ", e === "card" ? "card" : e === "wallet" ? "wallet" : "account"]
								});
							})() : null,
							onConfirm: Mr,
							onCancel: Tr,
							onExit: Ir
						})
					}) : /* @__PURE__ */ (0, X.jsx)("div", {
						onScroll: Ie,
						className: "cashier-push flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto px-4 pb-4",
						children: /* @__PURE__ */ (0, X.jsxs)("div", {
							className: "mx-auto grid w-full max-w-[440px] gap-4",
							children: [
								ci,
								Bn && /* @__PURE__ */ (0, X.jsxs)(Af, {
									tone: "neutral",
									title: "Unverified account limit",
									children: [
										"Our operator policy caps unverified accounts at ",
										Ud(5e3, H, "pl-PL"),
										" deposited in total. Verify your ID to unlock higher limits and withdrawals."
									]
								}),
								/* @__PURE__ */ (0, X.jsx)(xm, {
									method: q,
									amount: rn,
									currency: H,
									amountError: vr,
									cardDetails: on,
									cardAttempted: cn,
									saveCard: un,
									onSaveCardChange: dn,
									activeSavedCard: xr,
									savedCardsCount: Be.length,
									useNewCard: We,
									savedCardCvc: Ke,
									onSavedCardCvcChange: Je,
									onOpenSavedCards: () => {
										rt(!1), at(null), Xe(!0);
									},
									onUseSavedCard: () => {
										Ge(!1), ln(!1), de(null);
									},
									blikCode: St,
									setBlikCode: Ct,
									bank: wt,
									setBank: Tt,
									blikOneClick: ve,
									onBlikOneClickChange: be,
									blikOneClickActive: we,
									onUseBlikCodeInstead: () => {
										B(!0), window.requestAnimationFrame(() => document.getElementById("blik-code")?.dataset?.noFocus);
									},
									onAmountChange: an,
									onCardChange: (e, t) => sn((n) => ({
										...n,
										[e]: t
									})),
									direction: "deposit",
									minAmount: or,
									maxAmount: wn === void 0 ? cr : Math.min(cr, wn),
									methodMaxAmount: cr,
									feeRate: lr,
									feeAwareMax: fr,
									dailyDepositLimit: T,
									remainingDailyLimit: wn,
									bonusSlot: h && !v ? /* @__PURE__ */ (0, X.jsx)(vp, {
										variant: "mini",
										offer: h,
										optedIn: ie,
										depositAmount: ir,
										onOptInChange: oe,
										onTerms: j
									}) : void 0,
									bonusRewardAmount: ii,
									bonusRewardLabel: ai,
									cardBlock: q.id === "card" ? ue : null,
									onSwitchToBlik: () => Er("blik"),
									summaryInFooter: !0,
									bonusPlacement: "before-auth"
								})
							]
						})
					}) : /* @__PURE__ */ (0, X.jsx)("div", {
						onScroll: Ie,
						className: "cashier-push flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto px-4 pb-4",
						children: jt === "active" ? /* @__PURE__ */ (0, X.jsx)("div", {
							className: "m-auto w-full max-w-[440px]",
							children: /* @__PURE__ */ (0, X.jsx)(Ef, {
								title: q?.flow === "card" ? "Opening 3D Secure" : void 0,
								description: q?.flow === "card" ? "Verify with your bank — we'll bring you right back." : void 0
							})
						}) : /* @__PURE__ */ (0, X.jsx)("div", {
							className: "mx-auto w-full max-w-[440px]",
							children: /* @__PURE__ */ (0, X.jsx)(Am, {
								status: U,
								method: q,
								amount: Z?.amount ?? ir,
								currency: H,
								onChooseAnother: Tr,
								transaction: Rt.find((e) => e.id === Vt),
								delayed: Rt.find((e) => e.id === Vt)?.delayed,
								onViewTransactions: () => {
									Ut(Vt), Pt("transactions");
								},
								onContactSupport: Vt === null ? void 0 : () => {
									let e = Rt.find((e) => e.id === Vt);
									e && en({
										kind: "fiat",
										transaction: e
									});
								},
								onCancel: Vt === null ? void 0 : () => Nr(Vt),
								onCheckCancel: Vt === null ? void 0 : () => Fr(Vt),
								showActions: !1,
								direction: V,
								card3ds: se3
							})
						})
					}) : Qr ? /* @__PURE__ */ (0, X.jsx)("div", {
						className: "flex min-h-0 flex-1 flex-col",
						children: /* @__PURE__ */ (0, X.jsx)(dp, {
							initialStep: S ?? (re === "pending" ? "submitted" : re === "rejected" ? "rejected" : "checklist"),
							initialData: me ?? void 0,
							failureReason: C,
							onContactSupport: (e) => en({
								kind: "identity",
								reason: e
							}),
							onBack: () => R(!1),
							onClose: Ir,
							onSubmit: (e) => {
								ge(e), L("pending");
								let t = `${e.iban.slice(0, 4)} •••• •••• ${e.iban.slice(-4)}`, n = Date.now();
								ct((r) => [
									{
										id: `dest-kyc-elixir-${n}`,
										methodId: "express-elixir",
										title: e.bankName,
										subtitle: t
									},
									{
										id: `dest-kyc-${n}`,
										methodId: "bank-transfer",
										title: e.bankName,
										subtitle: t
									},
									...r
								]);
							},
							onComplete: () => {
								L("verified"), R(!1), Qt("Identity verified. Withdrawals unlocked.");
							}
						})
					}) : /* @__PURE__ */ (0, X.jsx)("div", {
						ref: Me,
						onScroll: Ie,
						className: Y("flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto px-4", Q ? "pt-5" : "py-4"),
						children: /* @__PURE__ */ (0, X.jsxs)("div", {
							className: "mx-auto flex w-full min-w-0 max-w-[440px] flex-1 flex-col gap-8",
							children: [pi, V === "withdrawal" ? I === "pl-licensed" && re !== "verified" ? Qr ? null : /* @__PURE__ */ (0, X.jsx)("div", {
								className: "my-auto grid w-full gap-4 pb-5",
								children: /* @__PURE__ */ (0, X.jsx)(jf, {
									icon: re === "pending" ? /* @__PURE__ */ (0, X.jsx)(ye, {
										className: "size-14 text-warning",
										"aria-hidden": "true"
									}) : re === "rejected" ? /* @__PURE__ */ (0, X.jsx)(_e, {
										className: "size-14 text-danger",
										"aria-hidden": "true"
									}) : /* @__PURE__ */ (0, X.jsx)(Ne, {
										className: "size-14 text-foreground",
										"aria-hidden": "true"
									}),
									tone: re === "pending" ? "pending" : re === "rejected" ? "error" : "empty",
									title: re === "pending" ? "Verification in review" : re === "rejected" ? "We couldn't verify your details" : "Verify your account to withdraw",
									description: re === "pending" ? "We're checking your ID, PESEL, and Polish bank account. Withdrawals unlock automatically as soon as you're approved." : re === "rejected" ? "We couldn't match one of your details. Update it to unlock withdrawals." : "Polish regulations require a verified photo ID, PESEL, and your own Polish bank account (PL IBAN) before your first payout.",
									action: re === "pending" ? "Check status" : re === "rejected" ? "Fix verification" : "Verify identity",
									onAction: () => R(!0)
								})
							}) : /* @__PURE__ */ (0, X.jsxs)("div", {
								className: "flex min-w-0 flex-1 flex-col gap-5",
								children: [
									oi,
									v && mr > 0 && /* @__PURE__ */ (0, X.jsxs)(Af, {
										tone: "warning",
										title: "Active bonus wagering in progress",
										children: [
											"You have ",
											pp(mr, H),
											" left to wager. Withdrawing your real balance now will forfeit your active bonus (",
											pp(v.bonusAmount, H),
											") and bonus winnings."
										]
									}),
									/* @__PURE__ */ (0, X.jsx)("div", {
										className: "min-w-0 pb-5",
										children: (() => {
											let e = yn.find((e) => e.flow === "card"), t = yn.filter((e) => e.flow === "bank"), n = yn.filter((e) => e.flow !== "card" && e.flow !== "bank"), r = ot.filter((e) => e.methodId === "card" && !e.disabled), i = r[0], a = (e, t) => (e ?? (t ?? "").split(" · ")[0]).replace(/\s+business\s+days$/i, " days"), o = (e) => {
												let t = ot.filter((t) => t.methodId === e.id && !t.disabled), n = t[0];
												if (!n) return e;
												let r = a(e.eta, e.detail), i = n.subtitle?.match(/(\d{4})\s*$/)?.[1], o = i ? `${n.title} •••• ${i}` : n.title;
												return {
													...e,
													detail: r ? `${o} · ${r}` : o,
													badge: t.length > 1 ? `+${t.length - 1}` : void 0
												};
											}, s = [...t, ...n].map(o);
											return /* @__PURE__ */ (0, X.jsxs)("section", {
												"aria-labelledby": "withdrawal-to-title",
												className: "grid gap-2",
												children: [/* @__PURE__ */ (0, X.jsx)("h2", {
													id: "withdrawal-to-title",
													"data-section-label": !0,
													className: "type-footnote font-medium text-muted-foreground",
													children: "Withdraw to"
												}), /* @__PURE__ */ (0, X.jsxs)("div", {
													className: "grid gap-2",
													children: [
														e ? /* @__PURE__ */ (0, X.jsx)(_f, {
															variant: "navigate",
															icon: /* @__PURE__ */ (0, X.jsx)(vf, { children: i?.title.toLowerCase().includes("master") ? /* @__PURE__ */ (0, X.jsx)(Kf, {
																className: "h-[14px] w-auto shrink-0",
																"aria-hidden": "true"
															}) : i?.title.toLowerCase().includes("visa") ? /* @__PURE__ */ (0, X.jsx)(Gf, {
																className: "h-[11px] w-auto shrink-0",
																"aria-hidden": "true"
															}) : /* @__PURE__ */ (0, X.jsx)(Vf, {}) }),
															title: i ? i.title : e.name,
															description: a(e.eta, e.detail) || "1–2 days",
															badge: r.length > 1 ? /* @__PURE__ */ (0, X.jsx)(Lf, {
																tone: "info",
																label: `${r.length} saved cards`
															}) : void 0,
															onClick: () => Er(e.id)
														}) : null,
														s.length > 0 ? /* @__PURE__ */ (0, X.jsx)(_m, {
															methods: s,
															label: "Withdraw to",
															onSelect: Er
														}) : null,
														!e && s.length === 0 ? /* @__PURE__ */ (0, X.jsx)(jf, {
															icon: /* @__PURE__ */ (0, X.jsx)(Le, {
																className: "size-14 text-primary",
																"aria-hidden": "true"
															}),
															title: "No payout methods yet",
															description: "New withdrawal options for your region will appear here."
														}) : null
													]
												})]
											});
										})()
									})
								]
							}) : /* @__PURE__ */ (0, X.jsxs)("div", {
								className: "flex min-w-0 flex-1 flex-col gap-5",
								children: [(ri || h != null) && /* @__PURE__ */ (0, X.jsxs)("div", {
									className: "grid min-w-0 gap-2",
									children: [ri, h != null && /* @__PURE__ */ (0, X.jsx)(vp, {
										offer: h ?? void 0,
										optedIn: ie,
										active: v,
										onOptInChange: oe,
										onTerms: j
									})]
								}), wn === 0 ? /* @__PURE__ */ (0, X.jsx)("div", {
									className: "my-auto w-full pb-4",
									children: /* @__PURE__ */ (0, X.jsx)(jf, {
										icon: /* @__PURE__ */ (0, X.jsx)(qe, {
											className: "size-14 text-primary",
											"aria-hidden": "true"
										}),
										title: "Daily deposit limit reached",
										description: `Your responsible play limit resets in ${Pn} at midnight.`,
										action: "View responsible play limits",
										onAction: () => le(!0)
									})
								}) : /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)(gm, {
									recentDeposits: xn,
									region: "PL",
									selectedId: K?.id,
									bonusOffer: h,
									activeBonus: v,
									bonusOptedIn: ie,
									onOpenAll: () => et(!0),
									onSelectRepeat: Rr
								}), /* @__PURE__ */ (0, X.jsx)("div", {
									className: "min-w-0 pb-5",
									children: (() => {
										let e = (e) => {
											let t = k?.[e.id];
											if (t) return {
												...e,
												detail: t.detail,
												badge: t.badge,
												badgeTone: "default"
											};
											if (e.id !== "card" || !xr) return e;
											let n = `${xr.brand} •••• ${xr.last4}`, r = e.detail.split(" · ").find((e) => /\bfee\b/i.test(e) && !/^no fee$/i.test(e));
											return {
												...e,
												detail: r ? `${n} · ${r}` : n,
												badge: yr.length > 1 ? `${yr.length} saved cards` : void 0
											};
										}, t = bn.map((t) => ({
											...t,
											methods: t.methods.filter((e) => H === "PLN" || !Fp.includes(e.id)).map(e).sort((e, t) => Number(!!k?.[e.id]) - Number(!!k?.[t.id]))
										})).filter((e) => e.methods.length > 0), n = t.find((e) => e.id === "popular"), r = t.find((e) => e.id === "regular"), i = r ? r.methods.length <= 2 ? r.methods.map((e) => e.name).join(", ") : `${r.methods.slice(0, 2).map((e) => e.name).join(", ")} +${r.methods.length - 2} more` : "";
										return /* @__PURE__ */ (0, X.jsxs)("div", {
											className: "grid min-w-0 grid-cols-1 gap-2",
											children: [
												ci,
												n ? /* @__PURE__ */ (0, X.jsxs)("section", {
													"aria-labelledby": `fiat-group-${n.id}`,
													className: "grid gap-2",
													children: [/* @__PURE__ */ (0, X.jsx)("h2", {
														id: `fiat-group-${n.id}`,
														"data-section-label": !0,
														className: "type-footnote font-medium text-muted-foreground",
														children: `Popular in ${Dp.PL}`
													}), /* @__PURE__ */ (0, X.jsx)(_m, {
														methods: n.methods,
														label: `${n.title} · ${Dp.PL}`,
														onSelect: Er,
														bonusEligibleIds: h && !v && ie && !h.lockedReason ? [
															"blik",
															"applepay",
															"p24"
														] : void 0
													})]
												}, n.id) : null,
												r ? /* @__PURE__ */ (0, X.jsx)(_f, {
													variant: "navigate",
													icon: /* @__PURE__ */ (0, X.jsx)("span", {
														className: "flex items-center -space-x-2.5",
														"aria-hidden": "true",
														children: r.methods.slice(0, 3).map((e) => /* @__PURE__ */ (0, X.jsx)("span", {
															className: "flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-full border border-hairline bg-white p-0.5 text-zinc-900 dark:border-white/15",
															children: /* @__PURE__ */ (0, X.jsx)(sm, { method: e })
														}, e.id))
													}),
													title: "Other methods",
													description: i,
													onClick: () => Qe(!0)
												}) : null
											]
										});
									})()
								})] })]
							})]
						})
					})
				}),
				fi && /* @__PURE__ */ (0, X.jsx)(Bf, {
					plLicensed: I === "pl-licensed",
					onResponsiblePlay: () => le(!0)
				}),
				Nt === "deposit" && !gr && !Zr && jt !== "active" && (U === "idle" || Jr !== null || Yr && !!Z && U === "pending") && (Et !== null || U !== "idle") && /* @__PURE__ */ (0, X.jsx)("div", {
					className: Y("relative z-10 shrink-0 border-t border-hairline bg-background/85 px-4 pt-3 backdrop-blur-xl", U === "idle" && q ? "pb-5" : "pb-6"),
					children: /* @__PURE__ */ (0, X.jsxs)("div", {
						className: Y("mx-auto grid w-full max-w-[440px]", U === "idle" && V === "deposit" ? "gap-0" : "gap-2.5"),
						children: [
							U === "idle" && V === "deposit" && q && _r && !(q.id === "card" && ue) && /* @__PURE__ */ (0, X.jsx)("div", {
								className: "mb-3",
								children: /* @__PURE__ */ (0, X.jsx)(bm, {
									depositAmount: ir,
									fee: lr === void 0 ? null : ur,
									currency: H,
									bonusAmount: ii,
									bonusLabel: ai
								})
							}),
							U !== "idle" && Jr?.support ? /* @__PURE__ */ (0, X.jsx)(tf, {
								variant: "primary",
								label: Jr.label,
								onClick: Jr.run
							}) : U === "idle" && V === "deposit" && (q?.id === "applepay" || q?.id === "googlepay") ? /* @__PURE__ */ (0, X.jsx)(nf, {
								provider: q.id,
								disabled: di,
								onClick: Dr
							}) : U === "idle" || Jr !== null ? /* @__PURE__ */ (0, X.jsx)(ef, {
								variant: "primary",
								disabled: U === "idle" && di,
								onClick: () => {
									U === "idle" ? Dr() : Jr?.run();
								},
								children: U === "idle" ? ui : Jr?.label
							}) : null,
							U === "idle" && q && !(q.flow === "blik" && we) && !(q.id === "card" && ue) && /* @__PURE__ */ (0, X.jsx)(Nf, {
								label: "Encrypted & secure transaction",
								className: V === "deposit" ? "mt-2.5" : void 0
							}),
							Yr && V === "withdrawal" && U === "pending" && Z ? /* @__PURE__ */ (0, X.jsxs)("div", {
								className: "grid gap-2",
								children: [
									/* @__PURE__ */ (0, X.jsx)(ef, {
										variant: "primary",
										size: "lg",
										onClick: Tr,
										children: "Back to cashier"
									}),
									/* @__PURE__ */ (0, X.jsx)(wm, {
										visible: !0,
										variant: "danger",
										size: "lg",
										direction: "withdrawal",
										amountLabel: pp(Z.amount, Z.currency),
										destinationLabel: Z.destination ?? q?.name,
										onCheck: () => Fr(Z.id),
										onConfirm: () => Nr(Z.id)
									}),
									/* @__PURE__ */ (0, X.jsx)(tf, {
										label: Gr.contactSupport,
										variant: "ghost",
										onClick: () => en({
											kind: "fiat",
											transaction: Z
										})
									})
								]
							}) : Yr && U === "pending" && Z ? Z.cancelable ? /* @__PURE__ */ (0, X.jsxs)("div", {
								className: "grid gap-2",
								children: [/* @__PURE__ */ (0, X.jsx)(wm, {
									visible: !0,
									variant: "danger",
									size: "lg",
									direction: V,
									amountLabel: pp(Z.amount, Z.currency),
									destinationLabel: Z.destination ?? q?.name,
									onCheck: () => Fr(Z.id),
									onConfirm: () => Nr(Z.id)
								}), /* @__PURE__ */ (0, X.jsx)(tf, {
									label: Gr.contactSupport,
									variant: "secondary",
									onClick: () => en({
										kind: "fiat",
										transaction: Z
									})
								})]
							}) : /* @__PURE__ */ (0, X.jsx)(tf, {
								label: Gr.contactSupport,
								onClick: () => en({
									kind: "fiat",
									transaction: Z
								})
							}) : Yr && (ei || ti) && /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [ei && (ei.support ? /* @__PURE__ */ (0, X.jsx)(tf, {
								variant: "secondary",
								label: ei.label,
								onClick: ei.run
							}) : /* @__PURE__ */ (0, X.jsx)(ef, {
								variant: "secondary",
								onClick: ei.run,
								children: ei.label
							})), ti && (ti.support ? /* @__PURE__ */ (0, X.jsx)(tf, {
								label: ti.label,
								onClick: ti.run
							}) : /* @__PURE__ */ (0, X.jsx)(ef, {
								variant: "secondary",
								onClick: ti.run,
								children: ti.label
							}))] })
						]
					})
				}),
				/* @__PURE__ */ (0, X.jsx)(Qd, {
					open: !!(J && zn && K),
					title: zn ? zn.id === "card" && J?.destination ? J.destination : zn.name : "Quick deposit",
					titleAlign: "center",
					headerSeamless: !0,
					className: "max-h-[92%]",
					headerContent: J && zn ? zn.id === "card" ? /* @__PURE__ */ (0, X.jsxs)("span", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, X.jsx)(vf, { children: J.destination?.toLowerCase().includes("master") ? /* @__PURE__ */ (0, X.jsx)(Kf, {
							className: "h-[14px] w-auto shrink-0",
							"aria-hidden": "true"
						}) : /* @__PURE__ */ (0, X.jsx)(Gf, {
							className: "h-[10px] w-auto shrink-0",
							"aria-hidden": "true"
						}) }), J.destination?.match(/(\d{4})\s*$/)?.[1] && /* @__PURE__ */ (0, X.jsxs)("span", {
							className: "type-headline font-semibold tabular-nums",
							children: ["•••• ", J.destination.match(/(\d{4})\s*$/)?.[1]]
						})]
					}) : /* @__PURE__ */ (0, X.jsx)(om, {
						method: zn,
						variant: "header"
					}) : void 0,
					onClose: () => fn(null),
					footer: J && zn ? /* @__PURE__ */ (0, X.jsxs)("div", {
						className: "grid gap-2",
						children: [
							/* @__PURE__ */ (0, X.jsx)(bm, {
								depositAmount: Un > 0 ? Un : J.amount,
								fee: Xn,
								currency: J.currency,
								bonusAmount: tr,
								bonusLabel: h?.kind === "freebet" ? "Freebet" : "Bonus"
							}),
							zn.id === "applepay" || zn.id === "googlepay" ? /* @__PURE__ */ (0, X.jsx)(nf, {
								provider: zn.id,
								disabled: er,
								onClick: () => Hr(J, zn)
							}) : /* @__PURE__ */ (0, X.jsx)(ef, {
								disabled: er,
								onClick: () => Hr(J, zn),
								children: nr
							}),
							/* @__PURE__ */ (0, X.jsx)(Nf, { label: "Encrypted & secure transaction" }),
							pn === "editing" && ne && /* @__PURE__ */ (0, X.jsx)(cf, {
								compact: !0,
								onDigit: zr,
								onDecimal: Br,
								onBackspace: Vr,
								decimalLabel: ","
							})
						]
					}) : void 0,
					children: J && zn && K ? /* @__PURE__ */ (0, X.jsxs)("div", {
						className: "overflow-hidden rounded-card bg-surface-2",
						children: [pn === "collapsed" ? /* @__PURE__ */ (0, X.jsxs)("div", {
							className: "flex items-center gap-3 p-4",
							onFocusCapture: () => {
								mn("editing"), window.requestAnimationFrame(() => document.getElementById(`repeat-amount-${J.id}`)?.dataset?.noFocus);
							},
							children: [/* @__PURE__ */ (0, X.jsx)("div", {
								className: "min-w-0 flex-1",
								children: /* @__PURE__ */ (0, X.jsx)(lf, {
									id: `repeat-amount-${J.id}`,
									label: "Deposit amount",
									value: K.amount,
									currency: J.currency,
									flat: !0,
									onChange: (e) => fn({
										...K,
										amount: e
									})
								})
							}), /* @__PURE__ */ (0, X.jsx)("button", {
								type: "button",
								onClick: () => {
									mn("editing"), window.requestAnimationFrame(() => document.getElementById(`repeat-amount-${J.id}`)?.dataset?.noFocus);
								},
								className: "shrink-0 rounded type-footnote font-semibold text-primary-text transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
								children: "Edit"
							})]
						}) : /* @__PURE__ */ (0, X.jsxs)("div", {
							className: "grid gap-2.5 p-4",
							onFocusCapture: () => mn("editing"),
							children: [/* @__PURE__ */ (0, X.jsxs)("div", {
								className: "grid",
								children: [/* @__PURE__ */ (0, X.jsx)(lf, {
									id: `repeat-amount-${J.id}`,
									label: "Deposit amount",
									value: K.amount,
									currency: J.currency,
									ungrouped: !0,
									error: qn || K.attempted && !Jn,
									flat: !0,
									describedBy: qn ? `repeat-amount-error-${J.id}` : `repeat-amount-hint-${J.id}`,
									onChange: (e) => fn({
										...K,
										amount: e
									})
								}), qn ? /* @__PURE__ */ (0, X.jsx)("p", {
									id: `repeat-amount-error-${J.id}`,
									className: "type-caption-1 mt-2 px-0.5 text-left text-danger font-normal",
									role: "alert",
									children: Gn ? `Exceeds your daily deposit limit (${Ud(wn, J.currency, fp)} left).` : `Enter an amount between ${Ud(Hn.min, J.currency, fp)} and ${Ud(Kn, J.currency, fp)}.`
								}) : /* @__PURE__ */ (0, X.jsx)("p", {
									id: `repeat-amount-hint-${J.id}`,
									className: "type-caption-1 mt-2 px-0.5 tabular-nums text-muted-foreground font-normal",
									children: T !== void 0 && wn !== void 0 ? /* @__PURE__ */ (0, X.jsxs)("span", {
										className: "inline-flex flex-wrap items-center gap-x-1",
										children: [/* @__PURE__ */ (0, X.jsxs)("span", { children: [
											"Min ",
											Ud(Hn.min, J.currency, fp),
											" · Max ",
											Ud(Kn, J.currency, fp)
										] }), /* @__PURE__ */ (0, X.jsxs)(Fu, { children: [/* @__PURE__ */ (0, X.jsx)(Iu, {
											render: /* @__PURE__ */ (0, X.jsx)("button", {
												type: "button",
												"aria-label": "Daily deposit limit details",
												className: "inline-flex size-4 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
											}),
											children: /* @__PURE__ */ (0, X.jsx)(Fe, {
												className: "size-3",
												"aria-hidden": "true"
											})
										}), /* @__PURE__ */ (0, X.jsxs)(Lu, {
											side: "bottom",
											className: "w-60",
											children: [/* @__PURE__ */ (0, X.jsx)(Ru, { children: "Daily deposit limit" }), /* @__PURE__ */ (0, X.jsxs)(zu, { children: [
												"Your daily responsible play limit resets at midnight. You have ",
												Ud(wn, J.currency, fp),
												" remaining out of ",
												Ud(T, J.currency, fp),
												" today."
											] })]
										})] })]
									}) : Kn >= Hn.min ? `Min ${Ud(Hn.min, J.currency, fp)} · Max ${Ud(Kn, J.currency, fp)}` : `Daily limit reached (${Ud(Kn, J.currency, fp)} left today)`
								})]
							}), hr.length > 0 && /* @__PURE__ */ (0, X.jsx)(uf, {
								amounts: hr,
								format: (e) => Wd(e, "pl-PL"),
								value: hr.includes(Un) ? Un : null,
								surface: "card",
								onSelect: (e) => fn({
									...K,
									amount: String(e)
								})
							})]
						}), zn.flow === "blik" || zn.flow === "card" || zn.flow === "bank" ? /* @__PURE__ */ (0, X.jsxs)("div", {
							className: "grid gap-3 px-4 pb-4 pt-2",
							onFocusCapture: () => mn("expanded"),
							children: [
								zn.flow === "blik" && (we ? /* @__PURE__ */ (0, X.jsx)(ym, { onUseCodeInstead: () => {
									B(!0), window.requestAnimationFrame(() => document.getElementById(`repeat-code-${J.id}`)?.dataset?.noFocus);
								} }) : /* @__PURE__ */ (0, X.jsx)(kd, {
									id: `repeat-code-${J.id}`,
									label: "6-digit BLIK code",
									autoFocus: !0,
									variant: "floating",
									error: K.attempted && K.code.length !== 6,
									hint: K.attempted && K.code.length !== 6 ? "Enter the 6-digit code." : void 0,
									value: K.code,
									surface: "card",
									onChange: (e) => fn({
										...K,
										code: e
									})
								})),
								zn.flow === "card" ? /* @__PURE__ */ (0, X.jsxs)("div", {
									className: "grid gap-1.5",
									children: [/* @__PURE__ */ (0, X.jsx)(Ad, {
										id: `repeat-cvc-${J.id}`,
										label: "CVV / CVC",
										flat: !0,
										type: "password",
										inputMode: "numeric",
										autoComplete: "cc-csc",
										maxLength: 3,
										"data-autofocus": "",
										error: K.attempted && K.cvc.length !== 3,
										"aria-invalid": K.attempted && K.cvc.length !== 3,
										"aria-describedby": K.attempted && K.cvc.length !== 3 ? `repeat-cvc-error-${J.id}` : void 0,
										value: K.cvc,
										onChange: (e) => fn({
											...K,
											cvc: Bp(e.target.value).slice(0, 3)
										}),
										trailing: /* @__PURE__ */ (0, X.jsxs)(Fu, { children: [/* @__PURE__ */ (0, X.jsx)(Iu, {
											render: /* @__PURE__ */ (0, X.jsx)("button", {
												type: "button",
												"aria-label": "What is CVV / CVC?",
												className: "-mr-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-surface-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
											}),
											children: /* @__PURE__ */ (0, X.jsx)(Yf, {})
										}), /* @__PURE__ */ (0, X.jsxs)(Lu, {
											side: "top",
											align: "end",
											className: "w-56",
											children: [/* @__PURE__ */ (0, X.jsx)(Ru, { children: "What is CVV / CVC?" }), /* @__PURE__ */ (0, X.jsx)(zu, { children: "The 3-digit security code on the back of your card." })]
										})] })
									}), K.attempted && K.cvc.length !== 3 && /* @__PURE__ */ (0, X.jsx)("p", {
										id: `repeat-cvc-error-${J.id}`,
										className: "type-caption-1 px-1 text-danger font-normal",
										role: "alert",
										children: "Enter the 3-digit code."
									})]
								}) : null,
								zn.flow === "bank" && /* @__PURE__ */ (0, X.jsx)(bf, {
									id: `repeat-bank-${J.id}`,
									label: "Bank",
									hideLabel: !0,
									borderless: !0,
									sheetTitle: "Choose your bank",
									placeholder: "Choose your bank",
									value: K.bank,
									options: Pd(zn.id === "p24" ? Lp : Ip),
									onChange: (e) => fn({
										...K,
										bank: e
									}),
									surface: "card",
									error: K.attempted && !K.bank,
									hint: K.attempted && !K.bank ? "Choose your bank." : void 0
								})
							]
						}) : null]
					}) : null
				}),
				/* @__PURE__ */ (0, X.jsx)(Qd, {
					open: !!qt,
					title: "Contact support",
					description: Yt ? void 0 : qt?.kind === "identity" ? "Our verification team will receive these details automatically." : "Our payments team will receive these transaction details automatically.",
					onClose: () => Jt(null),
					footer: Yt ? /* @__PURE__ */ (0, X.jsx)(ef, {
						onClick: () => Jt(null),
						children: "Done"
					}) : /* @__PURE__ */ (0, X.jsx)(ef, {
						onClick: () => Xt(!0),
						children: "Start live chat"
					}),
					children: Yt ? /* @__PURE__ */ (0, X.jsxs)("div", {
						className: "grid place-items-center gap-2 rounded-card bg-surface-2 p-5 text-center",
						children: [
							/* @__PURE__ */ (0, X.jsx)(kf, {
								compact: !0,
								tone: "success"
							}),
							/* @__PURE__ */ (0, X.jsx)("p", {
								className: "type-callout text-foreground font-medium",
								children: "Live chat opened"
							}),
							qt?.kind === "fiat" && /* @__PURE__ */ (0, X.jsxs)("p", {
								className: "type-caption-1 text-muted-foreground font-normal",
								children: [
									"Transaction ID ",
									/* @__PURE__ */ (0, X.jsx)("span", {
										className: "type-numeric text-foreground",
										children: qt.transaction.reference
									}),
									" is attached for our payments team."
								]
							})
						]
					}) : /* @__PURE__ */ (0, X.jsxs)("div", {
						className: "grid gap-4",
						children: [qt?.kind === "identity" ? /* @__PURE__ */ (0, X.jsxs)(Sf, { children: [/* @__PURE__ */ (0, X.jsx)($, {
							label: "Topic",
							value: "Identity verification"
						}), qt.reason ? /* @__PURE__ */ (0, X.jsx)($, {
							label: "Needs fixing",
							value: {
								document: "Photo ID",
								personal: "Personal details & PESEL",
								bank: "Bank account"
							}[qt.reason]
						}) : null] }) : null, qt?.kind === "fiat" ? /* @__PURE__ */ (0, X.jsxs)(Sf, { children: [
							/* @__PURE__ */ (0, X.jsx)($, {
								label: "Transaction ID",
								value: /* @__PURE__ */ (0, X.jsx)("span", {
									className: "type-numeric",
									children: qt.transaction.reference
								})
							}),
							/* @__PURE__ */ (0, X.jsx)($, {
								label: "Amount",
								value: pp(qt.transaction.amount, qt.transaction.currency)
							}),
							/* @__PURE__ */ (0, X.jsx)($, {
								label: "Method",
								value: qt.transaction.method
							}),
							/* @__PURE__ */ (0, X.jsx)($, {
								label: "Status",
								value: {
									pending: "Pending",
									success: "Completed",
									failed: "Failed",
									canceled: "Canceled",
									expired: "Expired",
									unknown: "Checking"
								}[qt.transaction.status]
							})
						] }) : null]
					})
				}),
				/* @__PURE__ */ (0, X.jsx)(Qd, {
					open: ce,
					title: "Responsible play",
					description: "Gambling involves risk and is strictly for players aged 18 and over. Only deposit with payment methods registered in your own name.",
					onClose: () => le(!1),
					footer: /* @__PURE__ */ (0, X.jsx)(ef, {
						onClick: () => le(!1),
						children: "Got it"
					}),
					children: /* @__PURE__ */ (0, X.jsxs)("div", {
						className: "grid gap-4",
						children: [T !== void 0 || E !== void 0 || D !== void 0 ? /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)(Rf, { items: [
							...T !== void 0 && wn !== void 0 ? [{
								label: "Daily deposit limit",
								resetNote: `Resets in ${Pn} at midnight`,
								remaining: Ud(wn, H, fp),
								limit: Ud(T, H, fp),
								empty: wn === 0
							}] : [],
							...E !== void 0 && kn !== void 0 ? [{
								label: "Weekly deposit limit",
								resetNote: Ln,
								remaining: Ud(kn, H, fp),
								limit: Ud(E, H, fp),
								empty: kn === 0
							}] : [],
							...D !== void 0 && An !== void 0 ? [{
								label: "Monthly deposit limit",
								resetNote: Rn,
								remaining: Ud(An, H, fp),
								limit: Ud(D, H, fp),
								empty: An === 0
							}] : []
						] }), /* @__PURE__ */ (0, X.jsxs)(Sf, { children: [/* @__PURE__ */ (0, X.jsx)($, {
							label: "Account status",
							value: re === "verified" ? "Verified" : `Unverified · operator cap ${Ud(5e3, H, fp)}`
						}), /* @__PURE__ */ (0, X.jsx)($, {
							label: "License",
							value: I === "pl-licensed" ? "Polish Ministry of Finance (MF)" : "Licensed & regulated"
						})] })] }) : /* @__PURE__ */ (0, X.jsxs)(Sf, { children: [
							/* @__PURE__ */ (0, X.jsx)($, {
								label: "Account status",
								value: re === "verified" ? "Verified" : `Unverified · operator cap ${Ud(5e3, H, fp)}`
							}),
							/* @__PURE__ */ (0, X.jsx)($, {
								label: "Daily deposit limit",
								value: "Not set"
							}),
							/* @__PURE__ */ (0, X.jsx)($, {
								label: "License",
								value: I === "pl-licensed" ? "Polish Ministry of Finance (MF)" : "Licensed & regulated"
							})
						] }), /* @__PURE__ */ (0, X.jsx)(ef, {
							variant: "secondary",
							fullWidth: !0,
							onClick: () => {
								le(!1), fe(!0);
							},
							children: "Set limits or self-exclude"
						})]
					})
				}),
				/* @__PURE__ */ (0, X.jsx)(Qd, {
					open: z,
					title: "Player protection",
					description: "Set your own safeguards at any time. Lowering a limit, taking a time-out, or self-excluding takes effect immediately; raising a limit takes effect after a cooling-off period.",
					onClose: () => fe(!1),
					footer: /* @__PURE__ */ (0, X.jsx)(ef, {
						onClick: () => fe(!1),
						children: "Done"
					}),
					children: /* @__PURE__ */ (0, X.jsxs)("div", {
						className: "grid gap-4",
						children: [/* @__PURE__ */ (0, X.jsxs)(Sf, { children: [
							/* @__PURE__ */ (0, X.jsx)($, {
								label: "Daily deposit limit",
								value: T ? Ud(T, H, fp) : "Not set"
							}),
							/* @__PURE__ */ (0, X.jsx)($, {
								label: "Time-out",
								value: "Pause your account for a chosen period"
							}),
							/* @__PURE__ */ (0, X.jsx)($, {
								label: "Self-exclusion",
								value: "Exclude from play for a set period or permanently"
							}),
							/* @__PURE__ */ (0, X.jsx)($, {
								label: "Reality check",
								value: "Optional session-time reminders while you play"
							})
						] }), /* @__PURE__ */ (0, X.jsx)(Af, {
							tone: "neutral",
							title: "Need support?",
							children: "Free, confidential help for gambling problems is available. Contact our support team and they will connect you with a national helpline."
						})]
					})
				}),
				/* @__PURE__ */ (0, X.jsx)(Qd, {
					open: $e,
					title: `All ${xn.length} deposits`,
					description: "Tap a deposit to use the same method and amount again.",
					onClose: () => et(!1),
					children: /* @__PURE__ */ (0, X.jsx)("div", {
						className: "grid gap-2",
						children: xn.map((e, t) => {
							let n = tm.fiat.find((t) => t.name === e.method && (t.regions?.includes("PL") ?? !0));
							if (!n) return null;
							let r = n.id === "card", i = r ? e.destination ?? n.name : n.name, a = new Intl.DateTimeFormat("en-GB", {
								day: "numeric",
								month: "short"
							}).format(new Date(e.createdAt));
							return /* @__PURE__ */ (0, X.jsxs)("button", {
								type: "button",
								"aria-haspopup": "dialog",
								onClick: () => {
									et(!1), Rr(e);
								},
								className: "flex w-full items-center gap-3 rounded-card bg-surface-2 px-4 py-3 text-left transition-colors hover:bg-surface-3/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:bg-surface-3/70",
								children: [
									r ? /* @__PURE__ */ (0, X.jsx)(vf, { children: e.destination?.toLowerCase().includes("master") ? /* @__PURE__ */ (0, X.jsx)(Kf, {
										className: "h-[14px] w-auto shrink-0",
										"aria-hidden": "true"
									}) : /* @__PURE__ */ (0, X.jsx)(Gf, {
										className: "h-[11px] w-auto shrink-0",
										"aria-hidden": "true"
									}) }) : /* @__PURE__ */ (0, X.jsx)(om, { method: n }),
									/* @__PURE__ */ (0, X.jsxs)("span", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, X.jsx)("span", {
											className: "type-callout block truncate text-foreground font-medium",
											children: i
										}), /* @__PURE__ */ (0, X.jsx)("span", {
											className: "type-caption-1 mt-0.5 block tabular-nums text-muted-foreground font-normal",
											children: t === 0 ? `Last used · ${a}` : a
										})]
									}),
									/* @__PURE__ */ (0, X.jsx)("span", {
										className: "type-callout shrink-0 font-semibold tabular-nums text-foreground",
										children: Ud(e.amount, e.currency, fp)
									}),
									/* @__PURE__ */ (0, X.jsx)(he, {
										className: "size-4 shrink-0 text-text-tertiary",
										"aria-hidden": "true"
									})
								]
							}, e.id);
						})
					})
				}),
				/* @__PURE__ */ (0, X.jsx)(Qd, {
					open: Ye,
					title: nt ? "Manage cards" : "Saved cards",
					headerContent: nt ? /* @__PURE__ */ (0, X.jsxs)("div", {
						className: "flex min-w-0 items-center gap-2.5",
						children: [/* @__PURE__ */ (0, X.jsx)(Xd, {
							label: "Back to saved cards",
							onClick: () => {
								rt(!1), at(null);
							},
							children: /* @__PURE__ */ (0, X.jsx)(pe, {
								className: "size-[15px]",
								"aria-hidden": "true"
							})
						}), /* @__PURE__ */ (0, X.jsx)("h2", {
							className: "type-title-3 truncate font-semibold",
							children: "Manage cards"
						})]
					}) : void 0,
					onClose: () => {
						Xe(!1), rt(!1), at(null);
					},
					footer: nt ? /* @__PURE__ */ (0, X.jsx)(ef, {
						variant: "secondary",
						onClick: () => {
							rt(!1), at(null);
						},
						children: "Done"
					}) : /* @__PURE__ */ (0, X.jsxs)("div", {
						className: "grid gap-1.5",
						children: [/* @__PURE__ */ (0, X.jsx)(ef, {
							variant: "secondary",
							onClick: () => {
								Ge(!0), ln(!1), de(null), Xe(!1);
							},
							children: "Pay with a new card"
						}), Be.length > 0 ? /* @__PURE__ */ (0, X.jsx)(ef, {
							variant: "ghost",
							size: "sm",
							onClick: () => {
								rt(!0), at(null);
							},
							children: "Manage cards"
						}) : null]
					}),
					children: (() => {
						let e = (e) => /* @__PURE__ */ (0, X.jsx)(vf, { children: e === "Visa" ? /* @__PURE__ */ (0, X.jsx)(Gf, {
							className: "h-[11px] w-auto shrink-0",
							"aria-hidden": "true"
						}) : /* @__PURE__ */ (0, X.jsx)(Kf, {
							className: "h-[14px] w-auto shrink-0",
							"aria-hidden": "true"
						}) }), t = (e) => [
							`Exp ${e.expiry}`,
							e.issuer ?? e.holder,
							!e.expired && e.lastUsed ? "Last used" : null
						].filter(Boolean).join(" · "), n = (e) => {
							let t = Be.filter((t) => t.id !== e);
							if (Ve(t), ct((t) => t.filter((t) => t.id !== `dest-${e}`)), at(null), He === e) {
								let e = t.filter((e) => !e.expired);
								Ue((e.find((e) => e.lastUsed) ?? e[0])?.id ?? null), Je("");
							}
							t.length === 0 && (rt(!1), Xe(!1), Ge(!0));
						}, r = (r) => {
							let i = it === r.id;
							return /* @__PURE__ */ (0, X.jsxs)("div", {
								className: Y("w-full min-w-0 rounded-card px-4 py-3 transition-colors", i ? "bg-surface-2 ring-1 ring-danger/30" : "bg-surface-2"),
								children: [/* @__PURE__ */ (0, X.jsxs)("div", {
									className: "flex w-full min-w-0 items-center gap-3",
									children: [
										/* @__PURE__ */ (0, X.jsx)("span", {
											className: "flex h-8 w-[52px] shrink-0 items-center justify-center",
											children: e(r.brand)
										}),
										/* @__PURE__ */ (0, X.jsxs)("span", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, X.jsx)("span", {
												className: "type-callout block truncate text-foreground tabular-nums font-medium",
												children: i ? `Remove ${r.brand} •••• ${r.last4}?` : `${r.brand} •••• ${r.last4}`
											}), /* @__PURE__ */ (0, X.jsx)("span", {
												className: "type-footnote mt-0.5 block truncate tabular-nums text-muted-foreground font-normal",
												children: t(r)
											})]
										}),
										i ? null : /* @__PURE__ */ (0, X.jsx)(Xd, {
											label: `Remove ${r.brand} ending in ${r.last4}`,
											onClick: () => at(r.id),
											className: "hover:border-danger/30 hover:bg-danger-surface hover:text-danger",
											children: /* @__PURE__ */ (0, X.jsx)(tt, {
												className: "size-[15px]",
												"aria-hidden": "true"
											})
										})
									]
								}), i ? /* @__PURE__ */ (0, X.jsxs)("div", {
									className: "mt-2.5 grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, X.jsx)(ef, {
										variant: "secondary",
										size: "sm",
										onClick: () => at(null),
										className: "bg-surface-3 hover:bg-surface-3/80",
										children: "Cancel"
									}), /* @__PURE__ */ (0, X.jsx)(ef, {
										variant: "danger",
										size: "sm",
										onClick: () => n(r.id),
										children: "Remove card"
									})]
								}) : null]
							}, r.id);
						};
						return /* @__PURE__ */ (0, X.jsxs)("div", {
							className: "grid gap-3",
							children: [yr.length > 0 ? nt ? /* @__PURE__ */ (0, X.jsx)("div", {
								className: "grid gap-2",
								children: yr.map(r)
							}) : /* @__PURE__ */ (0, X.jsx)(ff, {
								label: "Saved cards",
								children: yr.map((n) => /* @__PURE__ */ (0, X.jsx)(_f, {
									icon: e(n.brand),
									title: `${n.brand} •••• ${n.last4}`,
									description: t(n),
									variant: "select",
									selected: xr?.id === n.id,
									onClick: () => {
										xr?.id !== n.id && Je(""), Ue(n.id), Ge(!1), ln(!1), de(null), Xe(!1);
									}
								}, n.id))
							}) : null, br.length > 0 ? /* @__PURE__ */ (0, X.jsxs)("div", {
								className: Y("grid gap-2", yr.length > 0 && "mt-1"),
								children: [/* @__PURE__ */ (0, X.jsx)("p", {
									"data-section-label": !0,
									className: "type-footnote font-medium text-muted-foreground",
									children: "Expired"
								}), br.map((n) => nt ? r(n) : /* @__PURE__ */ (0, X.jsxs)("div", {
									"aria-disabled": "true",
									className: "flex w-full items-center gap-3 rounded-card bg-surface-2 px-4 py-3 opacity-60",
									children: [
										/* @__PURE__ */ (0, X.jsx)("span", {
											className: "flex h-8 w-[52px] shrink-0 items-center justify-center",
											children: e(n.brand)
										}),
										/* @__PURE__ */ (0, X.jsxs)("span", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, X.jsxs)("span", {
												className: "type-callout block text-foreground tabular-nums font-medium",
												children: [
													n.brand,
													" •••• ",
													n.last4
												]
											}), /* @__PURE__ */ (0, X.jsx)("span", {
												className: "type-footnote mt-0.5 block truncate tabular-nums text-muted-foreground font-normal",
												children: t(n)
											})]
										}),
										/* @__PURE__ */ (0, X.jsx)("span", {
											className: "shrink-0 type-caption-1 font-medium text-danger",
											children: "Expired"
										})
									]
								}, n.id))]
							}) : null]
						});
					})()
				}),
				/* @__PURE__ */ (0, X.jsx)(Qd, {
					open: Ze,
					title: "Other methods",
					onClose: () => Qe(!1),
					children: (() => {
						let e = (bn.find((e) => e.id === "regular")?.methods ?? []).filter((e) => H === "PLN" || !Fp.includes(e.id));
						return e.length > 0 ? /* @__PURE__ */ (0, X.jsx)(_m, {
							methods: e,
							label: "Other methods",
							onSelect: (e) => {
								Qe(!1), Er(e);
							}
						}) : null;
					})()
				})
			]
		})
	});
}
// src/stories/cashier-fixtures.ts
var Nm = {
	id: 2,
	reference: "TXN-DEPOSIT-1",
	createdAt: "2026-11-07T18:00:00Z",
	method: "Card",
	amount: 100,
	fee: 3,
	currency: "PLN",
	status: "success",
	direction: "deposit"
}, Pm = {
	id: 1,
	reference: "TXN-4F82B1C9",
	createdAt: "2026-11-07T19:00:00Z",
	method: "Card",
	amount: 50,
	fee: 1.5,
	currency: "PLN",
	status: "success",
	direction: "withdrawal",
	destination: "Visa •••• 4242",
	eta: "1–2 business days"
}, Fm = {
	...Nm,
	id: 3,
	method: "Bank transfer"
}, Im = [
	"pending",
	"success",
	"failed",
	"canceled",
	"expired"
];
Array.from({ length: 14 }, (e, t) => {
	let n = (/* @__PURE__ */ new Date(Date.UTC(2026, 10, 8) - t * 3 * 24 * 60 * 60 * 1e3)).toISOString();
	return {
		id: 200 + t,
		reference: `TXN-LONG-${t + 1}`,
		createdAt: n,
		method: t % 2 == 0 ? "BLIK" : "Card",
		amount: 20 + t * 10,
		fee: t % 2 == 0 ? 0 : (20 + t * 10) * .03,
		currency: "PLN",
		status: Im[t % Im.length],
		delayed: t === 0,
		chargeState: t === 0 ? "not_charged" : void 0,
		cancelable: t === 0
	};
});
// src/embed-slides.tsx
var Lm = {
	lavender: [
		"#f2efff",
		"#5b46c4",
		"#181622",
		"#a79df5"
	],
	peach: [
		"#fff3e6",
		"#b85109",
		"#1f1814",
		"#ff9d66"
	],
	mint: [
		"#edfbf2",
		"#167a3f",
		"#131d17",
		"#52dc90"
	],
	rose: [
		"#fff0f5",
		"#b8295c",
		"#20151a",
		"#f582ad"
	],
	ice: [
		"#eef5ff",
		"#1258b8",
		"#131a24",
		"#6aa9ff"
	],
	sand: [
		"#fff7e0",
		"#9a6500",
		"#1f1b12",
		"#ebc056"
	],
	coral: [
		"#fff0ec",
		"#b33818",
		"#211614",
		"#f89176"
	],
	aqua: [
		"#eaf9f9",
		"#0d7373",
		"#121d1e",
		"#4fd1cf"
	],
	plum: [
		"#f7effa",
		"#852aa8",
		"#1d1521",
		"#d290f0"
	]
}, Rm = {
	id: 90,
	reference: "TXN-FUNDED-1",
	createdAt: "2026-11-04T15:00:00Z",
	method: "BLIK",
	amount: 850,
	fee: 0,
	currency: "PLN",
	status: "success"
}, zm = {
	id: "welcome-100",
	title: "100% welcome bonus",
	kind: "welcome",
	matchPercent: 100,
	cap: 500,
	currency: "PLN",
	wageringMultiplier: 3,
	wageringBasis: "bonus",
	minDeposit: 50,
	maxBet: 200,
	maxCashout: null,
	expiryDays: 14,
	minOdds: "1.75+",
	gameWeightsNote: "Applies to sports bets with min. odds 1.75.",
	excludedGamesNote: "Cashed-out and void bets do not count."
}, Bm = {
	id: "returning-reload-100",
	title: "100% reload bonus",
	kind: "reload",
	matchPercent: 100,
	cap: 100,
	currency: "PLN",
	wageringMultiplier: 35,
	wageringBasis: "bonus",
	minDeposit: 100,
	maxBet: 5,
	maxCashout: 500,
	expiryDays: 30
};
function Vm(e, t, n) {
	return {
		x: (e.left - t.left) / n,
		y: (e.top - t.top) / n,
		width: e.width / n,
		height: e.height / n
	};
}
function Hm(e, t, n = !1) {
	let r = e.querySelectorAll("*");
	for (let e = 0; e < r.length; e++) {
		let i = r[e];
		if (i.children.length === 0) {
			let e = i.textContent?.trim() ?? "";
			if (n ? e === t : e.includes(t)) return i;
		}
	}
	return null;
}
function Um(e, t) {
	let n = Math.min(e.left, t.left), r = Math.min(e.top, t.top), i = Math.max(e.right, t.right), a = Math.max(e.bottom, t.bottom);
	return new DOMRect(n, r, i - n, a - r);
}
var Wm = [
	{
		id: "deposit-01",
		tone: "lavender",
		num: "01",
		label: "Intent",
		title: "Pick the goal first",
		desc: "Depositing and withdrawing follow different rules. Splitting them at the top keeps users on one task with no wrong turns.",
		props: { hideComplianceFooter: !0 },
		cropTop: () => 0,
		findHighlight: (e) => Array.from(e.querySelectorAll("[role=\"tab\"], button")).find((e) => e.textContent?.trim() === "Deposit")?.parentElement?.getBoundingClientRect() ?? null,
		hlRadius: 999,
		hlPad: 5
	},
	{
		id: "deposit-02",
		tone: "peach",
		num: "02",
		label: "Clarity",
		title: "Decide before you tap",
		desc: "Users shouldn’t open three screens to find the right option. Subtitles explain each method, and saved cards show on the row.",
		props: { hideComplianceFooter: !0 },
		cropTop: (e) => {
			let t = Hm(e, "Popular in Poland", !0);
			if (!t) return 213;
			let n = t.getBoundingClientRect(), r = e.getBoundingClientRect();
			return Math.max(0, (n.top - r.top) / (r.width / 375) - 20);
		},
		findHighlight: (e) => Array.from(e.querySelectorAll("button, [role=\"button\"]")).find((e) => e.textContent?.includes("Card") && e.textContent?.includes("saved card"))?.getBoundingClientRect() ?? null,
		hlRadius: 18,
		hlPad: 4
	},
	{
		id: "deposit-03",
		tone: "mint",
		num: "03",
		label: "Location",
		title: "Local methods by location",
		desc: "The list adapts to the user’s country. In Poland, BLIK, Apple Pay, and Przelewy24 lead instead of a long global list.",
		props: { hideComplianceFooter: !0 },
		cropTop: () => 0,
		findHighlight: (e) => Array.from(e.querySelectorAll("button")).find((e) => e.textContent?.includes("BLIK") && e.textContent?.includes("Pay with your bank app"))?.getBoundingClientRect() ?? null,
		hlRadius: 18,
		hlPad: 4
	},
	{
		id: "deposit-04",
		tone: "rose",
		num: "04",
		label: "Quick deposit",
		title: "Quick Deposit when saved",
		desc: "New users have nothing to repeat, so this row stays hidden. After a payment, it saves their last method and amount.",
		props: {
			hideComplianceFooter: !0,
			initialTransactions: [
				{
					id: 10,
					reference: "TXN-RECENT-1",
					createdAt: "2026-11-07T18:00:00Z",
					method: "BLIK",
					amount: 250,
					fee: 0,
					currency: "PLN",
					status: "success"
				},
				{
					id: 11,
					reference: "TXN-RECENT-2",
					createdAt: "2026-11-06T12:00:00Z",
					method: "Card",
					destination: "Visa •••• 4242",
					amount: 500,
					fee: 15,
					currency: "PLN",
					status: "success"
				},
				{
					id: 12,
					reference: "TXN-RECENT-3",
					createdAt: "2026-11-05T16:00:00Z",
					method: "Apple Pay",
					amount: 100,
					fee: 0,
					currency: "PLN",
					status: "success"
				}
			]
		},
		cropTop: () => 0,
		findHighlight: (e) => Array.from(e.querySelectorAll("button, [role=\"button\"]")).find((e) => e.textContent?.includes("Last used") && e.textContent?.includes("250"))?.getBoundingClientRect() ?? null,
		hlRadius: 18,
		hlPad: 4
	},
	{
		id: "deposit-05",
		tone: "ice",
		num: "05",
		label: "Bonuses",
		title: "Clear terms, no popups",
		desc: "Bonus rules shouldn’t surprise users after a win. Opting in happens inline with wagering, minimum deposit, and expiry upfront.",
		props: {
			hideComplianceFooter: !0,
			bonusOffer: Bm,
			initialBonusOptedIn: !0
		},
		cropTop: () => 0,
		findHighlight: (e) => {
			let t = Hm(e, "100% reload bonus");
			if (!t) return null;
			let n = e.getBoundingClientRect().width / 375, r = t;
			for (let e = 0; e < 6 && r?.parentElement; e++) if (r = r.parentElement, r.textContent?.includes("Terms") && r.getBoundingClientRect().width / n > 280) return r.getBoundingClientRect();
			return null;
		},
		hlRadius: 20,
		hlPad: 4
	},
	{
		id: "deposit-07",
		tone: "coral",
		num: "06",
		label: "Safety",
		title: "Prevent double charges",
		desc: "When a payment might have gone through, Retry disappears. Users see their transaction ID and a direct path to support.",
		props: {
			hideComplianceFooter: !0,
			initialMethod: "blik",
			initialStatus: "failed",
			initialChargeState: "charged",
			initialTransactions: [Rm, {
				id: 1,
				reference: "TXN-4F82B1C9",
				createdAt: (/* @__PURE__ */ new Date()).toISOString(),
				method: "BLIK",
				amount: 50,
				fee: 0,
				currency: "PLN",
				status: "failed",
				chargeState: "charged"
			}]
		},
		cropTop: () => 0,
		findHighlight: (e) => {
			let t = Hm(e, "Your account may have been charged");
			if (!t) return null;
			let n = e.getBoundingClientRect().width / 375, r = t;
			for (let e = 0; e < 5 && r?.parentElement; e++) if (r = r.parentElement, r.textContent?.includes("Check your banking app") && r.getBoundingClientRect().width / n > 280) return r.getBoundingClientRect();
			return null;
		},
		hlRadius: 18,
		hlPad: 4
	},
	{
		id: "deposit-a-01",
		tone: "peach",
		num: "01",
		label: "Localization",
		title: "Local rails with context",
		desc: "Market ranking puts Polish rails first. Subtitles and saved-card counts remove guesswork before you tap.",
		props: { hideComplianceFooter: !0 },
		cropTop: (e) => {
			let t = Hm(e, "Popular in Poland", !0);
			if (!t) return 213;
			let n = t.getBoundingClientRect(), r = e.getBoundingClientRect();
			return Math.max(0, (n.top - r.top) / (r.width / 375) - 20);
		},
		findHighlight: (e) => Array.from(e.querySelectorAll("button, [role=\"button\"]")).find((e) => e.textContent?.includes("Card") && e.textContent?.includes("saved card"))?.getBoundingClientRect() ?? null,
		hlRadius: 18,
		hlPad: 4
	},
	{
		id: "deposit-a-02",
		tone: "rose",
		num: "02",
		label: "Retention",
		title: "Conditional repeat shortcuts",
		desc: "Stays hidden until the first payment to avoid empty-state clutter. Returning users get one-tap repeats.",
		props: {
			hideComplianceFooter: !0,
			initialTransactions: [
				{
					id: 10,
					reference: "TXN-RECENT-1",
					createdAt: "2026-11-07T18:00:00Z",
					method: "BLIK",
					amount: 250,
					fee: 0,
					currency: "PLN",
					status: "success"
				},
				{
					id: 11,
					reference: "TXN-RECENT-2",
					createdAt: "2026-11-06T12:00:00Z",
					method: "Card",
					destination: "Visa •••• 4242",
					amount: 500,
					fee: 15,
					currency: "PLN",
					status: "success"
				},
				{
					id: 12,
					reference: "TXN-RECENT-3",
					createdAt: "2026-11-05T16:00:00Z",
					method: "Apple Pay",
					amount: 100,
					fee: 0,
					currency: "PLN",
					status: "success"
				}
			]
		},
		cropTop: () => 0,
		findHighlight: (e) => Array.from(e.querySelectorAll("button, [role=\"button\"]")).find((e) => e.textContent?.includes("Last used") && e.textContent?.includes("250"))?.getBoundingClientRect() ?? null,
		hlRadius: 18,
		hlPad: 4
	},
	{
		id: "deposit-a-03",
		tone: "ice",
		num: "03",
		label: "Consent",
		title: "Upfront bonus consent",
		desc: "Buried wagering rules drive disputes and chargebacks. Minimum deposit, wagering, and expiry sit beside the toggle.",
		props: {
			hideComplianceFooter: !0,
			bonusOffer: Bm,
			initialBonusOptedIn: !0
		},
		cropTop: () => 0,
		findHighlight: (e) => {
			let t = Hm(e, "100% reload bonus");
			if (!t) return null;
			let n = e.getBoundingClientRect().width / 375, r = t;
			for (let e = 0; e < 6 && r?.parentElement; e++) if (r = r.parentElement, r.textContent?.includes("Terms") && r.getBoundingClientRect().width / n > 280) return r.getBoundingClientRect();
			return null;
		},
		hlRadius: 20,
		hlPad: 4
	},
	{
		id: "deposit-flow-01",
		tone: "ice",
		num: "01",
		label: "FTD Entry",
		title: "Local rails & upfront bonus terms",
		desc: "First-time payers see zero repeat clutter, Polish rails ranked first, and wagering rules inline beside opt-in.",
		props: {
			hideComplianceFooter: !0,
			bonusOffer: zm,
			initialBonusOptedIn: !0
		},
		cropTop: () => 0,
		findHighlight: (e) => {
			let t = Hm(e, "100% welcome bonus");
			if (!t) return null;
			let n = e.getBoundingClientRect().width / 375, r = t;
			for (let e = 0; e < 6 && r?.parentElement; e++) if (r = r.parentElement, r.textContent?.includes("Terms") && r.getBoundingClientRect().width / n > 280) return r.getBoundingClientRect();
			return null;
		},
		hlRadius: 20,
		hlPad: 4
	},
	{
		id: "deposit-flow-02",
		tone: "lavender",
		num: "02",
		label: "BLIK Entry",
		title: "Single-screen code & 1-Click opt-in",
		desc: "Presets, 6-digit code paste, live bonus credit, and optional BLIK 1-Click tokenization sit on a single sheet.",
		props: {
			hideComplianceFooter: !0,
			initialMethod: "blik",
			initialBlikCode: "428913",
			bonusOffer: zm,
			initialBonusOptedIn: !0
		},
		cropTop: () => 0,
		findHighlight: (e) => {
			let t = Hm(e, "Save BLIK 1-Click");
			if (!t) return null;
			return t.closest(".rounded-card")?.getBoundingClientRect() ?? null;
		},
		hlRadius: 20,
		hlPad: 4
	},
	{
		id: "deposit-flow-03",
		tone: "sand",
		num: "03",
		label: "Bank Handoff",
		title: "Timed approval in your bank app",
		desc: "A synced 2-minute countdown and 3-step timeline keep players in place while approving in their bank app.",
		props: {
			hideComplianceFooter: !0,
			headerMethodLogo: !0,
			initialMethod: "blik",
			initialStatus: "pending"
		},
		cropTop: () => 0,
		findHighlight: (e) => e.querySelector("ol")?.getBoundingClientRect() ?? null,
		hlRadius: 16,
		hlPad: 6
	},
	{
		id: "deposit-flow-04",
		tone: "mint",
		num: "04",
		label: "Settlement",
		title: "Credited once, routed back to play",
		desc: "Confirmed status prevents duplicate retries and prioritizes Back to game as the single primary action.",
		props: {
			hideComplianceFooter: !0,
			headerMethodLogo: !0,
			initialMethod: "blik",
			initialStatus: "success"
		},
		cropTop: () => 0,
		findHighlight: (e) => e.querySelector("ol")?.getBoundingClientRect() ?? null,
		hlRadius: 16,
		hlPad: 6
	},
	{
		id: "deposit-flow-05",
		tone: "peach",
		num: "05",
		label: "Quick Deposit",
		title: "Wide repeat cards for returners",
		desc: "Once a player has funded their account, Quick deposit surfaces wide cards for their last-used rails and preset amounts right on the hub.",
		props: {
			hideComplianceFooter: !0,
			initialBalance: -150,
			initialTransactions: [
				{
					id: 10,
					reference: "TXN-RECENT-1",
					createdAt: "2026-11-07T18:00:00Z",
					method: "BLIK",
					amount: 250,
					fee: 0,
					currency: "PLN",
					status: "success"
				},
				{
					id: 11,
					reference: "TXN-RECENT-2",
					createdAt: "2026-11-06T12:00:00Z",
					method: "Card",
					destination: "Visa •••• 4242",
					amount: 500,
					fee: 15,
					currency: "PLN",
					status: "success"
				},
				{
					id: 12,
					reference: "TXN-RECENT-3",
					createdAt: "2026-11-05T16:00:00Z",
					method: "Apple Pay",
					amount: 100,
					fee: 0,
					currency: "PLN",
					status: "success"
				}
			]
		},
		cropTop: () => 0,
		findHighlight: (e) => e.querySelector("section[aria-labelledby=\"recent-deposits-title\"]")?.getBoundingClientRect() ?? null,
		hlRadius: 18,
		hlPad: 4
	},
	{
		id: "deposit-flow-06",
		tone: "rose",
		num: "06",
		label: "In-Context Repeat",
		title: "Prefilled sheet without leaving the hub",
		desc: "Tapping a Quick deposit card opens a prefilled BLIK sheet over the hub — carrying over the last rail and amount so repeat top-ups take seconds.",
		action: "open_quick_blik",
		props: {
			hideComplianceFooter: !0,
			initialBalance: -150,
			initialTransactions: [
				{
					id: 10,
					reference: "TXN-RECENT-1",
					createdAt: "2026-11-07T18:00:00Z",
					method: "BLIK",
					amount: 250,
					fee: 0,
					currency: "PLN",
					status: "success"
				},
				{
					id: 11,
					reference: "TXN-RECENT-2",
					createdAt: "2026-11-06T12:00:00Z",
					method: "Card",
					destination: "Visa •••• 4242",
					amount: 500,
					fee: 15,
					currency: "PLN",
					status: "success"
				},
				{
					id: 12,
					reference: "TXN-RECENT-3",
					createdAt: "2026-11-05T16:00:00Z",
					method: "Apple Pay",
					amount: 100,
					fee: 0,
					currency: "PLN",
					status: "success"
				}
			]
		},
		cropTop: (e) => {
			let t = e.querySelector("[role=\"dialog\"]");
			if (!t) return 0;
			let n = t.getBoundingClientRect(), r = e.getBoundingClientRect();
			return Math.max(0, (n.top - r.top) / (r.width / 375) - 82);
		},
		findHighlight: (e) => e.querySelector("[role=\"dialog\"] .overflow-hidden.rounded-card")?.getBoundingClientRect() ?? e.querySelector("[role=\"dialog\"]")?.getBoundingClientRect() ?? null,
		hlRadius: 18,
		hlPad: 4
	},
	{
		id: "activity-log-01",
		tone: "sand",
		num: "04",
		label: "Activity Log",
		title: "Unified ledger with live pending",
		desc: "Pending deposits and queued withdrawals share one filterable ledger so players always know settlement status.",
		props: {
			hideComplianceFooter: !0,
			initialView: "transactions",
			initialTransactions: [
				{
					id: 301,
					reference: "TXN-DEP-PEND",
					createdAt: (/* @__PURE__ */ new Date()).toISOString(),
					method: "BLIK",
					amount: 100,
					fee: 0,
					currency: "PLN",
					status: "pending",
					direction: "deposit",
					expiresAt: new Date(Date.now() + 9e4).toISOString()
				},
				{
					id: 302,
					reference: "TXN-WD-REV",
					createdAt: new Date(Date.now() - 27e5).toISOString(),
					method: "Express Elixir",
					destination: "mBank",
					amount: 200,
					fee: 0,
					currency: "PLN",
					status: "pending",
					direction: "withdrawal",
					cancelable: !0
				},
				{
					id: 303,
					reference: "TXN-DEP-OK",
					createdAt: "2026-11-06T19:30:00Z",
					method: "BLIK",
					amount: 250,
					fee: 0,
					currency: "PLN",
					status: "success",
					direction: "deposit"
				},
				{
					id: 304,
					reference: "TXN-DEP-CARD",
					createdAt: "2026-11-05T14:20:00Z",
					method: "Card",
					destination: "Visa •••• 4242",
					amount: 500,
					fee: 0,
					currency: "PLN",
					status: "success",
					direction: "deposit"
				}
			]
		},
		cropTop: () => 0,
		findHighlight: (e) => {
			let t = Hm(e, "Awaiting approval");
			if (!t) return null;
			let n = e.getBoundingClientRect().width / 375, r = t;
			for (let e = 0; e < 6 && r?.parentElement; e++) {
				r = r.parentElement;
				let e = r.getBoundingClientRect();
				if (r.textContent?.includes("In review") && e.width / n > 280 && e.height / n < 240) return e;
			}
			return null;
		},
		hlRadius: 18,
		hlPad: 4
	},
	{
		id: "withdrawal-01",
		tone: "plum",
		num: "01",
		label: "Destinations",
		title: "Saved payouts ready to go",
		desc: "Users shouldn’t re-enter bank details to cash out. Saved options appear first with arrival times right on each row.",
		props: {
			hideComplianceFooter: !0,
			initialMode: "withdrawal",
			initialTransactions: [{
				...Nm,
				amount: 700
			}]
		},
		cropTop: () => 0,
		findHighlight: (e) => Array.from(e.querySelectorAll("button")).find((e) => e.textContent?.includes("Visa") && e.textContent?.includes("4242"))?.getBoundingClientRect() ?? null,
		hlRadius: 18,
		hlPad: 4
	},
	{
		id: "withdrawal-02",
		tone: "aqua",
		num: "02",
		label: "Amount",
		title: "Limits and fees upfront",
		desc: "Hidden fees and unclear limits cause drop-off. Available balance sets the cap, with quick amounts and total deducted shown clearly.",
		action: "wd_amount",
		props: {
			hideComplianceFooter: !0,
			initialMode: "withdrawal",
			initialMethod: "card",
			initialTransactions: [{
				...Nm,
				amount: 250
			}]
		},
		cropTop: () => 0,
		findHighlight: (e) => {
			let t = e.querySelector("input");
			if (!t) return null;
			let n = e.getBoundingClientRect().width / 375, r = t;
			for (let e = 0; e < 4 && r?.parentElement; e++) {
				r = r.parentElement;
				let e = r.getBoundingClientRect();
				if (e.width / n > 260 && e.height / n >= 48 && e.height / n <= 96) return e;
			}
			return t.getBoundingClientRect();
		},
		hlRadius: 16,
		hlPad: 4
	},
	{
		id: "withdrawal-03",
		tone: "lavender",
		num: "03",
		label: "Status",
		title: "Track every payout step",
		desc: "Waiting for money feels uncertain without updates. The timeline shows each step clearly, including when you can still cancel.",
		props: {
			hideComplianceFooter: !0,
			initialMode: "withdrawal",
			initialMethod: "card",
			initialStatus: "pending",
			initialTransactions: [{
				...Nm,
				amount: 700
			}, {
				...Pm,
				amount: 100,
				status: "pending",
				cancelable: !0
			}]
		},
		cropTop: () => 0,
		findHighlight: (e) => Array.from(e.querySelectorAll("ol, ul, [role=\"tabpanel\"]")).find((e) => e.textContent?.includes("Withdrawal requested") && e.getBoundingClientRect().height > 40)?.getBoundingClientRect() ?? null,
		hlRadius: 16,
		hlPad: 5
	},
	{
		id: "withdrawal-04",
		tone: "sand",
		num: "04",
		label: "Pending",
		title: "Pending payouts, one tap",
		desc: "Users waiting on a payout check status first. A collapsed bar keeps it visible on top without crowding the home screen.",
		props: {
			hideComplianceFooter: !0,
			bonusOffer: Bm,
			initialBonusOptedIn: !0,
			dailyDepositLimit: 1e3,
			initialTransactions: [
				{
					id: 101,
					reference: "TXN-RECENT-1",
					createdAt: (/* @__PURE__ */ new Date()).toISOString(),
					method: "BLIK",
					amount: 250,
					fee: 0,
					currency: "PLN",
					status: "success"
				},
				{
					id: 102,
					reference: "TXN-RECENT-2",
					createdAt: "2026-11-06T12:00:00Z",
					method: "Card",
					destination: "Visa •••• 4242",
					amount: 500,
					fee: 15,
					currency: "PLN",
					status: "success"
				},
				{
					id: 103,
					reference: "TXN-RECENT-3",
					createdAt: "2026-11-05T16:00:00Z",
					method: "Apple Pay",
					amount: 300,
					fee: 0,
					currency: "PLN",
					status: "success"
				},
				{
					...Pm,
					id: 201,
					reference: "TXN-WD-CANCEL",
					method: "Standard Elixir",
					destination: "mBank",
					amount: 200,
					fee: 0,
					status: "pending",
					direction: "withdrawal",
					cancelable: !0
				},
				{
					...Pm,
					id: 202,
					reference: "TXN-WD-SENT",
					method: "Express Elixir",
					destination: "PKO BP",
					amount: 150,
					fee: 0,
					status: "pending",
					direction: "withdrawal",
					cancelable: !1
				}
			]
		},
		cropTop: () => 0,
		findHighlight: (e) => Array.from(e.querySelectorAll("button")).find((e) => e.textContent?.includes("pending withdrawals"))?.getBoundingClientRect() ?? null,
		hlRadius: 18,
		hlPad: 4
	},
	{
		id: "withdrawal-05",
		tone: "ice",
		num: "05",
		label: "Verification",
		title: "Verify only when cashing out",
		desc: "Instead of blocking users upfront, verification gates withdrawals with a clear three-step checklist for details, ID, and IBAN.",
		props: {
			hideComplianceFooter: !0,
			initialMode: "withdrawal",
			kycStatus: "unverified",
			initialKycStep: "checklist",
			initialTransactions: [Fm]
		},
		cropTop: () => 0,
		findHighlight: (e) => {
			let t = Hm(e, "Personal details & PESEL");
			if (!t) return null;
			let n = e.getBoundingClientRect().width / 375, r = t;
			for (let e = 0; e < 6 && r?.parentElement; e++) {
				r = r.parentElement;
				let e = r.getBoundingClientRect();
				if (r.textContent?.includes("Personal details") && r.textContent?.includes("Polish bank account") && e.width / n > 280 && e.height / n < 360) return e;
			}
			return null;
		},
		hlRadius: 20,
		hlPad: 5
	},
	{
		id: "withdrawal-06",
		tone: "peach",
		num: "06",
		label: "Bonus gate",
		title: "Warn before bonus cancels",
		desc: "Users shouldn’t lose an active bonus by surprise. A clear notice shows remaining rollover before they choose to withdraw.",
		props: {
			hideComplianceFooter: !0,
			initialMode: "withdrawal",
			initialTransactions: [{
				...Fm,
				amount: 300
			}],
			activeBonus: {
				offer: zm,
				bonusAmount: 100,
				depositAmount: 100,
				contributed: 180,
				expiresAt: "2026-12-20T23:59:59Z"
			}
		},
		cropTop: () => 0,
		findHighlight: (e) => {
			let t = Hm(e, "Active bonus wagering");
			if (!t) return null;
			let n = e.getBoundingClientRect().width / 375, r = t;
			for (let e = 0; e < 5 && r?.parentElement; e++) {
				r = r.parentElement;
				let e = r.getBoundingClientRect();
				if (r.textContent?.includes("left to wager") && e.width / n > 280 && e.height / n < 240) return e;
			}
			return null;
		},
		hlRadius: 18,
		hlPad: 4
	},
	{
		id: "withdrawal-07",
		tone: "rose",
		num: "07",
		label: "Recovery",
		title: "No funds lost on failure",
		desc: "When a payout fails, users worry their money disappeared. Status confirms it returned to balance and points to another method.",
		props: {
			hideComplianceFooter: !0,
			initialMode: "withdrawal",
			initialMethod: "card",
			initialStatus: "failed",
			initialTransactions: [{
				...Nm,
				amount: 250
			}, {
				...Pm,
				amount: 100,
				status: "failed"
			}]
		},
		cropTop: () => 0,
		findHighlight: (e) => Array.from(e.querySelectorAll("ol, ul, [role=\"tabpanel\"]")).find((e) => e.textContent?.includes("Withdrawal requested") && e.getBoundingClientRect().height > 40)?.getBoundingClientRect() ?? null,
		hlRadius: 16,
		hlPad: 5
	},
	{
		id: "withdrawal-a-01",
		tone: "plum",
		num: "01",
		label: "Return-to-source",
		title: "Saved rails with live ETAs",
		desc: "Closed-loop payouts keep verified card and Express Elixir rails ready with settlement speed shown before selection.",
		props: {
			hideComplianceFooter: !0,
			initialMode: "withdrawal",
			initialTransactions: [{
				...Nm,
				amount: 250
			}]
		},
		cropTop: () => 0,
		findHighlight: (e) => Array.from(e.querySelectorAll("button")).find((e) => e.textContent?.includes("Visa") && e.textContent?.includes("4242"))?.getBoundingClientRect() ?? null,
		hlRadius: 18,
		hlPad: 4
	},
	{
		id: "withdrawal-a-02",
		tone: "aqua",
		num: "02",
		label: "Fee clarity",
		title: "Net cap and fees upfront",
		desc: "Max cashout adjusts for fees automatically so Withdraw all never fails balance checks, while Total deducted stays explicit.",
		action: "wd_amount",
		props: {
			hideComplianceFooter: !0,
			initialMode: "withdrawal",
			initialMethod: "card",
			initialTransactions: [{
				...Nm,
				amount: 250
			}]
		},
		cropTop: () => 0,
		findHighlight: (e) => {
			let t = Hm(e, "Withdraw all");
			if (!t) return null;
			let n = e.getBoundingClientRect().width / 375, r = t;
			for (let e = 0; e < 4 && r?.parentElement; e++) {
				r = r.parentElement;
				let e = r.getBoundingClientRect();
				if (r.querySelector("input") && e.width / n > 240 && e.height / n < 150) return e;
			}
			return t.parentElement?.getBoundingClientRect() ?? null;
		},
		hlRadius: 16,
		hlPad: 5
	},
	{
		id: "withdrawal-a-03",
		tone: "rose",
		num: "03",
		label: "Reconciliation",
		title: "Failed payouts unlock balance",
		desc: "Declined cashouts never trap funds in limbo. Status confirms full balance restoration before routing to a fallback rail.",
		props: {
			hideComplianceFooter: !0,
			initialMode: "withdrawal",
			initialMethod: "card",
			initialStatus: "failed",
			initialTransactions: [{
				...Nm,
				amount: 250
			}, {
				...Pm,
				amount: 100,
				status: "failed"
			}]
		},
		cropTop: () => 0,
		findHighlight: (e) => Array.from(e.querySelectorAll("ol, ul, [role=\"tabpanel\"]")).find((e) => e.textContent?.includes("Withdrawal requested") && e.getBoundingClientRect().height > 40)?.getBoundingClientRect() ?? null,
		hlRadius: 16,
		hlPad: 5
	}
], Gm = () => document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
function Km() {
	let [e, t] = (0, _.useState)(Gm);
	return (0, _.useEffect)(() => {
		let e = new MutationObserver(() => t(Gm()));
		return e.observe(document.documentElement, {
			attributes: !0,
			attributeFilter: ["data-theme"]
		}), () => e.disconnect();
	}, []), e;
}
var qm = "\n:host {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n.cs-card {\n  position: relative;\n  width: 100%;\n  height: 100%;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  font-family: \"Geist Variable\", \"Geist\", -apple-system, BlinkMacSystemFont, sans-serif;\n  text-rendering: optimizeLegibility;\n  -webkit-font-smoothing: antialiased;\n}\n.cs-head {\n  width: 100%;\n  height: 37.52%;\n  padding: 9.16% 7.77% 0;\n  text-align: center;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  box-sizing: border-box;\n  flex-shrink: 0;\n}\n.cs-kicker {\n  display: inline-flex;\n  gap: calc(var(--cs-unit) * 18);\n  font-family: \"IBM Plex Mono\", monospace;\n  font-size: calc(var(--cs-unit) * 20);\n  font-weight: 500;\n  letter-spacing: 0.16em;\n  text-transform: uppercase;\n  margin-bottom: calc(var(--cs-unit) * 22);\n  line-height: 1;\n}\n.cs-title {\n  margin: 0 0 calc(var(--cs-unit) * 18);\n  font-size: calc(var(--cs-unit) * 44);\n  font-weight: 700;\n  letter-spacing: -0.03em;\n  line-height: 1.12;\n  text-wrap: balance;\n}\n.cs-desc {\n  margin: 0;\n  max-width: calc(var(--cs-unit) * 590);\n  font-size: calc(var(--cs-unit) * 25);\n  font-weight: 450;\n  line-height: 1.42;\n  letter-spacing: -0.01em;\n  text-wrap: pretty;\n}\n.cs-sheet {\n  position: relative;\n  width: 77.222%;\n  flex: 1;\n  min-height: 0;\n  border-radius: calc(var(--cs-unit) * 46) calc(var(--cs-unit) * 46) 0 0;\n  overflow: hidden;\n  clip-path: inset(0 round calc(var(--cs-unit) * 46) calc(var(--cs-unit) * 46) 0 0);\n  isolation: isolate;\n  box-sizing: border-box;\n}\n.cs-scaler {\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: 375px;\n  min-height: 980px;\n  transform-origin: top left;\n  pointer-events: none;\n  user-select: none;\n}\n.cs-hl {\n  position: absolute;\n  pointer-events: none;\n  box-sizing: border-box;\n  z-index: 40;\n}\n/* Ensure dialog/sheet inside deposit-09 clips neatly inside the 375px frame */\n.cs-phone-inner {\n  position: relative;\n  width: 375px;\n  min-height: 980px;\n  text-align: left;\n}\n.cs-phone-inner > div > main {\n  min-height: 0 !important;\n  padding: 0 !important;\n}\n.cs-phone-inner > div > main > section {\n  min-height: 760px !important;\n  width: 100% !important;\n  max-width: none !important;\n  border-radius: 0 !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  --tw-ring-shadow: 0 0 #0000 !important;\n}\n.cs-phone-inner [role=\"dialog\"] {\n  max-height: 720px !important;\n}\n.cs-card[data-slide-id^=\"deposit-flow-\"] .cs-head,\n.cs-card[data-slide-id^=\"withdrawal-a-\"] .cs-head,\n.cs-card[data-slide-id=\"activity-log-01\"] .cs-head {\n  height: calc(var(--cs-unit) * 354);\n  padding: calc(var(--cs-unit) * 56) 7.77% calc(var(--cs-unit) * 18);\n}\n.cs-card[data-slide-id^=\"deposit-flow-\"] .cs-sheet,\n.cs-card[data-slide-id^=\"withdrawal-a-\"] .cs-sheet,\n.cs-card[data-slide-id=\"activity-log-01\"] .cs-sheet {\n  width: 73.889%;\n}\n.cs-card[data-slide-id=\"deposit-flow-04\"] .cs-phone-inner > div > main > section {\n  height: auto !important;\n  min-height: 0 !important;\n}\n.cs-card[data-slide-id=\"deposit-flow-04\"] .cs-phone-inner section > div:nth-child(2) > div {\n  padding-top: 6px !important;\n  padding-bottom: 6px !important;\n  gap: 8px !important;\n}\n.cs-card[data-slide-id=\"deposit-flow-04\"] .cs-phone-inner section > div:nth-child(2) > div > div:first-child {\n  gap: 4px !important;\n}\n.cs-card[data-slide-id=\"deposit-flow-04\"] .cs-phone-inner section > div:last-child {\n  padding-top: 6px !important;\n  padding-bottom: 10px !important;\n}\n.cs-card[data-slide-id=\"deposit-flow-04\"] .cs-phone-inner section > div:last-child > div {\n  gap: 6px !important;\n}\n.cs-card[data-slide-id=\"deposit-flow-04\"] .cs-phone-inner section > div:last-child button {\n  height: 40px !important;\n  min-height: 40px !important;\n}\n.cs-card[data-slide-id=\"deposit-flow-05\"] section[aria-labelledby=\"recent-deposits-title\"] .overflow-x-auto {\n  padding-bottom: 4px !important;\n  margin-bottom: -4px !important;\n}\n.cs-card[data-slide-id=\"deposit-flow-05\"] section[aria-labelledby=\"recent-deposits-title\"] button[aria-haspopup=\"dialog\"] {\n  width: 167px !important;\n}\n";
function Jm({ spec: e, hostEl: t }) {
	let n = Km(), r = n === "dark", [i, a, o, s] = Lm[e.tone], c = r ? o : i, l = r ? s : a, u = r ? "#F5F5F7" : "#111114", d = r ? "#A1A1AA" : "#4B4F58", f = r ? "#2684FF" : "#006EFF", p = r ? "rgba(38, 132, 255, 0.28)" : "rgba(0, 110, 255, 0.20)", m = r ? "rgba(255, 255, 255, 0.08)" : "rgba(15, 23, 42, 0.05)", h = (0, _.useRef)(null), g = (0, _.useRef)(null), [v, y] = (0, _.useState)(.5046), [b, x] = (0, _.useState)(0), [S, C] = (0, _.useState)(null), [w, T] = (0, _.useState)(0);
	(0, _.useLayoutEffect)(() => {
		let e = h.current;
		if (!e) return;
		let t = () => {
			let t = e.getBoundingClientRect().width;
			t > 0 && y(t / 720);
		};
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, []), (0, _.useEffect)(() => {
		let t = g.current;
		if (!t || !e.action) {
			T(1);
			return;
		}
		let n = !1, r = [], i = (e, t) => {
			r.push(window.setTimeout(() => {
				n || t();
			}, e));
		};
		return e.action === "click_250" ? i(120, () => {
			Array.from(t.querySelectorAll("button")).find((e) => e.textContent?.trim() === "250")?.click(), i(80, () => T(1));
		}) : e.action === "open_limits" ? i(120, () => {
			Array.from(t.querySelectorAll("button")).find((e) => e.textContent?.includes("View responsible play limits"))?.click(), i(180, () => T(1));
		}) : e.action === "open_quick_blik" ? i(120, () => {
			Array.from(t.querySelectorAll("button, [role=\"button\"]")).find((e) => e.textContent?.includes("Last used") && e.textContent?.includes("250"))?.click(), i(120, () => {
				let e = t.querySelector("[id^=\"repeat-code-\"]");
				e && e.dispatchEvent(new FocusEvent("focusin", { bubbles: !0 })), i(140, () => T(1));
			});
		}) : e.action === "wd_amount" && i(120, () => {
			Array.from(t.querySelectorAll("button")).find((e) => e.textContent?.includes("Continue"))?.click(), i(180, () => {
				Array.from(t.querySelectorAll("button")).find((e) => e.textContent?.trim() === "100")?.click(), i(80, () => T(1));
			});
		}), () => {
			n = !0, r.forEach((e) => window.clearTimeout(e));
		};
	}, [e.action]), (0, _.useLayoutEffect)(() => {
		let t = g.current;
		if (!t || w === 0) return;
		let n = () => {
			let n = t.getBoundingClientRect();
			if (n.width === 0) return;
			let r = n.width / 375, i = e.cropTop(t);
			x(i);
			let a = e.findHighlight(t);
			a && a.width > 0 && a.height > 0 && C(Vm(a, n, r));
		};
		n();
		let r = requestAnimationFrame(n), i = window.setTimeout(n, 180), a = window.setTimeout(n, 520);
		return document.fonts?.ready?.then(() => n()), () => {
			cancelAnimationFrame(r), window.clearTimeout(i), window.clearTimeout(a);
		};
	}, [
		w,
		n,
		v,
		e
	]);
	let E = v * (e.id.startsWith("deposit-flow-") || e.id.startsWith("withdrawal-a-") || e.id === "activity-log-01" ? 532 : 556) / 375, D = e.hlPad, O = S ? e.hlRadius >= 999 ? Math.min(999, (S.height + D * 2) / 2) : e.hlRadius : 0;
	return (0, _.useEffect)(() => {
		t.setAttribute("aria-label", `${e.num} ${e.label}: ${e.title}. ${e.desc}`);
	}, [t, e]), /* @__PURE__ */ (0, X.jsxs)("div", {
		ref: h,
		className: "cs-card",
		"data-slide-id": e.id,
		style: {
			background: c,
			"--cs-unit": `${v}px`
		},
		children: [/* @__PURE__ */ (0, X.jsxs)("div", {
			className: "cs-head",
			style: { color: u },
			children: [
				/* @__PURE__ */ (0, X.jsxs)("div", {
					className: "cs-kicker",
					style: { color: l },
					children: [/* @__PURE__ */ (0, X.jsx)("span", { children: e.num }), /* @__PURE__ */ (0, X.jsx)("span", { children: e.label.toUpperCase() })]
				}),
				/* @__PURE__ */ (0, X.jsx)("h3", {
					className: "cs-title",
					children: e.title
				}),
				/* @__PURE__ */ (0, X.jsx)("p", {
					className: "cs-desc",
					style: { color: d },
					children: e.desc
				})
			]
		}), /* @__PURE__ */ (0, X.jsx)("div", {
			className: "cs-sheet",
			style: {
				background: r ? "#0a0a10" : "#ffffff",
				boxShadow: `inset 0 0 0 1px ${m}`
			},
			"aria-hidden": "true",
			children: /* @__PURE__ */ (0, X.jsx)("div", {
				className: "cs-scaler",
				style: { transform: `translateY(${-b * E}px) scale(${E})` },
				children: /* @__PURE__ */ (0, X.jsxs)("div", {
					ref: g,
					"data-brand": "novabet",
					className: `cs-phone-inner ${r ? "dark cashier-ds" : "cashier-paper"}`,
					style: { background: "var(--background)" },
					inert: "",
					children: [/* @__PURE__ */ (0, X.jsx)("div", { children: /* @__PURE__ */ (0, X.jsx)(Mm, { ...e.props }) }), S ? /* @__PURE__ */ (0, X.jsx)("div", {
						className: "cs-hl",
						style: {
							left: `${S.x - D}px`,
							top: `${S.y - D}px`,
							width: `${S.width + D * 2}px`,
							height: `${S.height + D * 2}px`,
							borderRadius: `${O}px`,
							border: `1.9px solid ${f}`,
							boxShadow: `0 0 0 3.8px ${p}`
						}
					}) : null]
				})
			})
		})]
	});
}
var Ym = {
	initialMode: "withdrawal",
	initialTransactions: [
		{
			...Fm,
			amount: 800
		},
		{
			...Pm,
			id: 12,
			reference: "TXN-WD-CANCEL",
			method: "Standard Elixir",
			destination: "mBank",
			amount: 250,
			fee: 0,
			status: "pending",
			cancelable: !0
		},
		{
			...Pm,
			id: 13,
			reference: "TXN-WD-SENT",
			method: "Express Elixir",
			destination: "PKO BP",
			amount: 150,
			fee: 0,
			status: "pending",
			cancelable: !1
		}
	]
}, Xm = "\n:host {\n  display: block;\n  width: 100%;\n  height: 100%;\n  overflow: hidden;\n}\n.cl-wrap {\n  width: 100%;\n  height: 100%;\n  overflow: hidden;\n  position: relative;\n}\n.cl-scaler {\n  width: 375px;\n  transform-origin: top left;\n  position: absolute;\n  top: 0;\n  left: 0;\n  pointer-events: none;\n  user-select: none;\n}\n.cl-inner {\n  position: relative;\n  width: 375px;\n  text-align: left;\n}\n.cl-inner > div > main {\n  min-height: 0 !important;\n  padding: 0 !important;\n  margin: 0 !important;\n  display: block !important;\n}\n.cl-inner > div > main > section {\n  min-height: 760px !important;\n  width: 100% !important;\n  max-width: none !important;\n  margin: 0 !important;\n  border-radius: 0 !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  --tw-ring-shadow: 0 0 #0000 !important;\n}\n.cl-inner [role=\"dialog\"] {\n  max-height: 640px !important;\n}\n.cl-inner[data-blik-state] > div > main > section,\n.cl-inner[data-boundary-gate] > div > main > section {\n  height: var(--cl-h, 686px) !important;\n  min-height: 0 !important;\n  max-height: var(--cl-h, 686px) !important;\n}\n.cl-inner[data-boundary-gate=\"in-review\"] header,\n.cl-inner[data-boundary-gate=\"in-review\"] [aria-label=\"Cashier sections\"],\n.cl-inner[data-boundary-gate=\"in-review\"] section[aria-labelledby=\"withdrawal-to-title\"] {\n  display: none !important;\n}\n.cl-inner[data-boundary-gate=\"in-review\"] .overflow-y-auto {\n  padding-top: 24px !important;\n}\n.cl-inner[data-skin-slice] header {\n  display: none !important;\n}\n.cl-inner[data-skin-slice] .overflow-y-auto {\n  padding-top: 16px !important;\n}\n.cl-inner[data-skin-slice] .overflow-y-auto > div {\n  gap: 18px !important;\n}\n.cl-inner[data-skin-slice] section[aria-labelledby^=\"fiat-group-\"],\n.cl-inner[data-skin-slice] [aria-label=\"Popular · PL\"],\n.cl-inner[data-skin-slice] h2[data-section-label] {\n  display: none !important;\n}\n.cl-inner[data-blik-state] .overflow-y-auto,\n.cl-inner[data-blik-state] section > div:nth-child(2) > div {\n  padding-top: 12px !important;\n  padding-bottom: 12px !important;\n  gap: 12px !important;\n}\n.cl-inner[data-blik-state] .overflow-y-auto > div > div:nth-child(2) {\n  padding: 14px !important;\n}\n.cl-inner[data-blik-state] .overflow-y-auto > div > div:nth-child(2) > div:last-child {\n  margin-top: 12px !important;\n}\n.cl-inner[data-blik-state] ol[aria-label=\"Deposit status\"] > li {\n  padding-bottom: 12px !important;\n}\n.cl-inner[data-blik-state] ol[aria-label=\"Deposit status\"] > li:last-child {\n  padding-bottom: 0 !important;\n}\n.cl-inner[data-blik-state] section > div:last-child {\n  padding-top: 12px !important;\n  padding-bottom: 28px !important;\n}\n.cl-inner[data-blik-state] section > div:last-child > div {\n  gap: 8px !important;\n}\n.cl-inner[data-blik-state] section > div:last-child button {\n  height: 46px !important;\n  min-height: 46px !important;\n}\n.cl-inner[data-blik-state] header {\n  height: 54px !important;\n}\n.cl-inner[data-blik-state][data-mobile-auto=\"1\"] > div > main > section {\n  height: auto !important;\n  min-height: 0 !important;\n  max-height: none !important;\n}\n.cl-inner[data-blik-state][data-mobile-auto=\"1\"] .cashier-push,\n.cl-inner[data-blik-state][data-mobile-auto=\"1\"] .overflow-y-auto {\n  flex: 0 0 auto !important;\n  min-height: 0 !important;\n  overflow: visible !important;\n  padding-top: 8px !important;\n  padding-bottom: 0 !important;\n  gap: 8px !important;\n}\n.cl-inner[data-blik-state][data-mobile-auto=\"1\"] header {\n  height: 46px !important;\n}\n.cl-inner[data-blik-state][data-mobile-auto=\"1\"] ol[aria-label=\"Deposit status\"] > li {\n  padding-bottom: 10px !important;\n}\n.cl-inner[data-blik-state][data-mobile-auto=\"1\"] ol[aria-label=\"Deposit status\"] > li:last-child {\n  padding-bottom: 0 !important;\n}\n.cl-inner[data-blik-state][data-mobile-auto=\"1\"] section > div:last-child {\n  margin-top: 14px !important;\n  padding: 12px 16px 14px !important;\n}\n.cl-inner[data-blik-state][data-mobile-auto=\"1\"] section > div:last-child button {\n  height: 42px !important;\n  min-height: 42px !important;\n}\n";
function Zm({ hostEl: e }) {
	let t = Km() === "dark", n = (0, _.useRef)(null), [r, i] = (0, _.useState)(.664), [a, o] = (0, _.useState)(458), [s, c] = (0, _.useState)(0);
	(0, _.useLayoutEffect)(() => {
		let t = () => {
			let t = e.getBoundingClientRect();
			t.width > 0 && i(t.width / 375), t.height > 0 && o(t.height);
		};
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, [e]), (0, _.useEffect)(() => {
		let t = n.current;
		if (!t) return;
		let r = !1, i = [], a = (e, t) => {
			i.push(window.setTimeout(() => {
				r || t();
			}, e));
		};
		return a(80, () => {
			let n = Array.from(t.querySelectorAll("button[aria-expanded=\"false\"]")).find((e) => e.textContent?.includes("mBank") || e.textContent?.includes("In review"));
			n && n.click(), a(140, () => {
				let n = t.getBoundingClientRect(), r = Array.from(t.querySelectorAll("button")).find((e) => e.textContent?.includes("Cancel withdrawal"));
				if (!r || n.width === 0) return;
				let i = n.width / 375, a = (r.getBoundingClientRect().bottom - n.top) / i, o = e.getBoundingClientRect().height / i, s = a + 24 - o;
				s > 0 && c(Math.min(180, Math.round(s)));
			});
		}), () => {
			r = !0, i.forEach((e) => window.clearTimeout(e));
		};
	}, [e]);
	let l = Math.ceil(a / Math.max(.2, r)) + s;
	return /* @__PURE__ */ (0, X.jsx)("div", {
		className: "cl-wrap",
		style: { background: t ? "#0a0a14" : "#ffffff" },
		children: /* @__PURE__ */ (0, X.jsx)("div", {
			className: "cl-scaler",
			style: {
				transform: `translateY(${-s * r}px) scale(${r})`,
				height: `${l}px`
			},
			children: /* @__PURE__ */ (0, X.jsx)("div", {
				ref: n,
				"data-brand": "novabet",
				className: `cl-inner ${t ? "dark cashier-ds" : "cashier-paper"}`,
				style: {
					background: "var(--background)",
					minHeight: `${l}px`
				},
				children: /* @__PURE__ */ (0, X.jsx)("div", { children: /* @__PURE__ */ (0, X.jsx)(Mm, { ...Ym }) })
			})
		})
	});
}
function Kh({ hostEl: e }) {
	let t = Km() === "dark", [n, r] = (0, _.useState)(() => e.getAttribute("data-blik-state") || "unknown"), [i, a] = (0, _.useState)(.736), [o, s] = (0, _.useState)(574), [m, h] = (0, _.useState)(() => typeof window < "u" && Boolean(e.closest(".yb-mob-screen--full")) && window.matchMedia("(max-width: 1023px)").matches), f = (0, _.useRef)(null), [p, g] = (0, _.useState)(0);
	(0, _.useEffect)(() => {
		let t = () => r(e.getAttribute("data-blik-state") || "unknown");
		t();
		let n = new MutationObserver(t);
		return n.observe(e, {
			attributes: !0,
			attributeFilter: ["data-blik-state"]
		}), () => n.disconnect();
	}, [e]), (0, _.useEffect)(() => {
		let t = window.matchMedia("(max-width: 1023px)"), n = () => h(Boolean(e.closest(".yb-mob-screen--full")) && t.matches);
		return n(), t.addEventListener("change", n), () => t.removeEventListener("change", n);
	}, [e]), (0, _.useLayoutEffect)(() => {
		let t = () => {
			let t = e.getBoundingClientRect();
			t.width > 0 && a(t.width / 375), t.height > 0 && s(t.height);
		};
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, [e]), (0, _.useLayoutEffect)(() => {
		if (!m) {
			g(0);
			return;
		}
		let e = f.current;
		if (!e) return;
		let t = () => {
			let t = e.offsetHeight;
			t > 0 && g(t);
		};
		t();
		let r = new ResizeObserver(t);
		return r.observe(e), () => r.disconnect();
	}, [n, m]);
	let c = Math.max(680, Math.round(o / Math.max(.2, i))), l = {
		hideComplianceFooter: !0,
		headerMethodLogo: !0,
		card3dsShowcase: !0,
		initialMethod: "card",
		initialStatus: n,
		initialBalance: 700,
		...n === "failed" ? {
			initialDeclineReason: "card",
			initialChargeState: "not_charged"
		} : null
	};
	return /* @__PURE__ */ (0, X.jsx)("div", {
		className: "cl-wrap",
		style: {
			background: t ? "#0a0a14" : "#ffffff",
			...m ? { height: p > 0 ? `${Math.ceil(p * i)}px` : "auto" } : null
		},
		children: /* @__PURE__ */ (0, X.jsx)("div", {
			className: "cl-scaler",
			style: {
				transform: `scale(${i})`,
				height: m ? p > 0 ? `${p}px` : "auto" : `${c}px`
			},
			children: /* @__PURE__ */ (0, X.jsx)("div", {
				ref: f,
				"data-brand": "novabet",
				"data-blik-state": n,
				"data-mobile-auto": m ? "1" : "0",
				"data-compact": !m && c < 600 ? "1" : "0",
				className: `cl-inner ${t ? "dark cashier-ds" : "cashier-paper"}`,
				inert: !0,
				"aria-hidden": "true",
				style: m ? { background: "var(--background)" } : {
					background: "var(--background)",
					minHeight: `${c}px`,
					"--cl-h": `${c}px`
				},
				children: /* @__PURE__ */ (0, X.jsx)("div", { children: /* @__PURE__ */ (0, _.createElement)(Mm, {
					...l,
					key: n
				}) })
			})
		})
	});
}
var Jb = {
	"closed-loop": {
		hideComplianceFooter: !0,
		initialMode: "withdrawal",
		initialMethod: "bank-transfer",
		initialTransactions: [{
			...Fm,
			amount: 400
		}]
	},
	"in-review": {
		hideComplianceFooter: !0,
		hidePendingSupport: !0,
		expandCancelablePending: !0,
		initialMode: "withdrawal",
		initialTransactions: [
			{
				...Fm,
				amount: 800
			},
			{
				...Pm,
				id: 12,
				reference: "TXN-WD-CANCEL",
				method: "Standard Elixir",
				destination: "mBank",
				amount: 250,
				fee: 0,
				status: "pending",
				cancelable: !0
			},
			{
				...Pm,
				id: 13,
				reference: "TXN-WD-SENT",
				method: "Express Elixir",
				destination: "PKO BP",
				amount: 150,
				fee: 0,
				status: "pending",
				cancelable: !1
			}
		]
	},
	"identity-check": {
		hideComplianceFooter: !0,
		initialMode: "withdrawal",
		kycStatus: "unverified",
		initialKycStep: "checklist",
		initialTransactions: [Fm]
	},
	"bonus-lock": {
		hideComplianceFooter: !0,
		initialMode: "withdrawal",
		initialTransactions: [{
			...Fm,
			amount: 300
		}],
		activeBonus: {
			offer: zm,
			bonusAmount: 100,
			depositAmount: 100,
			contributed: 180,
			expiresAt: "2026-12-20T23:59:59Z"
		}
	}
};
function Wb({ hostEl: e }) {
	let t = Km() === "dark", [n, r] = (0, _.useState)(() => e.getAttribute("data-boundary-gate") || "closed-loop"), [a, o] = (0, _.useState)(.789), [s, c] = (0, _.useState)(616);
	(0, _.useEffect)(() => {
		let t = () => r(e.getAttribute("data-boundary-gate") || "closed-loop");
		t();
		let n = new MutationObserver(t);
		return n.observe(e, {
			attributes: !0,
			attributeFilter: ["data-boundary-gate"]
		}), () => n.disconnect();
	}, [e]), (0, _.useLayoutEffect)(() => {
		let t = () => {
			let t = e.getBoundingClientRect();
			t.width > 0 && o(t.width / 375), t.height > 0 && c(t.height);
		};
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, [e]);
	let l = Math.max(720, Math.round(s / Math.max(.2, a))), u = Jb[n] ?? Jb["closed-loop"];
	return /* @__PURE__ */ (0, X.jsx)("div", {
		className: "cl-wrap",
		style: { background: t ? "#0a0a14" : "#ffffff" },
		children: /* @__PURE__ */ (0, X.jsx)("div", {
			className: "cl-scaler",
			style: {
				transform: `scale(${a})`,
				height: `${l}px`
			},
			children: /* @__PURE__ */ (0, X.jsx)("div", {
				"data-brand": "novabet",
				"data-boundary-gate": n,
				className: `cl-inner ${t ? "dark cashier-ds" : "cashier-paper"}`,
				inert: !0,
				"aria-hidden": "true",
				style: {
					background: "var(--background)",
					minHeight: `${l}px`,
					"--cl-h": `${l}px`
				},
				children: /* @__PURE__ */ (0, X.jsx)("div", { children: /* @__PURE__ */ (0, _.createElement)(Mm, {
					...u,
					key: n
				}) })
			})
		})
	});
}
function Xb({ hostEl: e }) {
	let [t, n] = (0, _.useState)(() => e.getAttribute("data-slice-brand") || "novabet"), [r, i] = (0, _.useState)(() => e.getAttribute("data-slice-theme") || "light"), [a, o] = (0, _.useState)(.81), [s, c] = (0, _.useState)(218);
	(0, _.useEffect)(() => {
		let t = () => {
			n(e.getAttribute("data-slice-brand") || "novabet"), i(e.getAttribute("data-slice-theme") || "light");
		};
		t();
		let r = new MutationObserver(t);
		return r.observe(e, {
			attributes: !0,
			attributeFilter: ["data-slice-brand", "data-slice-theme"]
		}), () => r.disconnect();
	}, [e]), (0, _.useLayoutEffect)(() => {
		let t = () => {
			let t = e.getBoundingClientRect();
			t.width > 0 && o(t.width / 375), t.height > 0 && c(t.height);
		};
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, [e]);
	let l = Math.max(520, Math.round(s / Math.max(.2, a))), u = r === "dark";
	return /* @__PURE__ */ (0, X.jsx)("div", {
		className: "cl-wrap",
		style: { background: "transparent" },
		children: /* @__PURE__ */ (0, X.jsx)("div", {
			className: "cl-scaler",
			style: {
				transform: `scale(${a})`,
				height: `${l}px`
			},
			children: /* @__PURE__ */ (0, X.jsx)("div", {
				"data-brand": t,
				"data-skin-slice": t,
				className: `cl-inner ${u ? "dark cashier-ds" : "cashier-paper"}`,
				inert: !0,
				"aria-hidden": "true",
				style: {
					background: "var(--background)",
					minHeight: `${l}px`
				},
				children: /* @__PURE__ */ (0, X.jsx)("div", { children: /* @__PURE__ */ (0, _.createElement)(Mm, {
					hideComplianceFooter: !0,
					bonusOffer: zm,
					initialBonusOptedIn: !0,
					initialBalance: 700,
					key: `${t}-${r}`
				}) })
			})
		})
	});
}
async function Qm() {
	let e = Array.from(document.querySelectorAll("[data-cashier-slide]")), t = Array.from(document.querySelectorAll("[data-cashier-live]"));
	if (!e.length && !t.length) return;
	let n = new URL("./cashier-slides.css", "" + import.meta.url).href, r = (await fetch(n).then((e) => e.text())).replace(/:root\b/g, ":host, :root"), i = new CSSStyleSheet();
	i.replaceSync(r);
	let a = new CSSStyleSheet();
	a.replaceSync(qm);
	let o = new CSSStyleSheet();
	o.replaceSync(Xm), e.forEach((e) => {
		let t = e.getAttribute("data-cashier-slide"), n = Wm.find((e) => e.id === t);
		if (!n) return;
		let r = e.shadowRoot || e.attachShadow({ mode: "open" });
		r.adoptedStyleSheets = [i, a];
		let o = document.createElement("div");
		o.style.width = "100%", o.style.height = "100%", r.replaceChildren(o), (0, v.createRoot)(o).render(/* @__PURE__ */ (0, X.jsx)(_.StrictMode, { children: /* @__PURE__ */ (0, X.jsx)(Jm, {
			spec: n,
			hostEl: e
		}) }));
	}), t.forEach((e) => {
		let t = e.getAttribute("data-cashier-live");
		if (t !== "withdrawal-in-progress-both-expanded" && t !== "blik-state-machine" && t !== "withdrawal-boundaries" && t !== "brand-skin-slice") return;
		let n = e.shadowRoot || e.attachShadow({ mode: "open" });
		n.adoptedStyleSheets = [i, o];
		let r = document.createElement("div");
		r.style.width = "100%", r.style.height = "100%", n.replaceChildren(r), (0, v.createRoot)(r).render(/* @__PURE__ */ (0, X.jsx)(_.StrictMode, { children: t === "blik-state-machine" ? /* @__PURE__ */ (0, X.jsx)(Kh, { hostEl: e }) : t === "withdrawal-boundaries" ? /* @__PURE__ */ (0, X.jsx)(Wb, { hostEl: e }) : t === "brand-skin-slice" ? /* @__PURE__ */ (0, X.jsx)(Xb, { hostEl: e }) : /* @__PURE__ */ (0, X.jsx)(Zm, { hostEl: e }) }));
	});
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => {
	Qm();
}, { once: !0 }) : Qm();
