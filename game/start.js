// The first thing that runs, before the big program. Written so that old phone browsers can read it too.
// It tells the website in front of the game where the start is and what went wrong, also when the program can not start at all.
(function () {
    var step = window.tararbariStep = { name: 'program', part: 0.02, problems: [], failed: false, others: [] }
    // Which browser this is, for the message when it does not work
    var agent = navigator.userAgent, found = /(SamsungBrowser|OPR|EdgA?|FBAV|Firefox|FxiOS|CriOS|Chrome|Version)\/(\d+)/.exec(agent)
    step.device = (found ? found[1] + ' ' + found[2] : 'browser') + ', ' + ((/Android [\d.]+|iPhone OS \d+|iPad/.exec(agent) || /Windows|Mac|Linux/.exec(agent) || [''])[0]) + (/; wv\)|FBAN|FBAV|Instagram/.test(agent) ? ', inside an app' : '')
    function keep(text) {
        if (step.problems.length < 6) step.problems.push(String(text).slice(0, 220))
    }
    window.addEventListener('error', function (event) {
        var target = event.target
        if (target && target !== window && (target.src || target.href)) {
            // A missing picture is no reason to stop
            if (target.tagName !== 'SCRIPT') return
            keep('file ' + String(target.src).split('/').pop().slice(0, 60))
            step.failed = true
            return
        }
        // An error of something else on this phone (an app or an add-on puts its own code into pages): no reason to stop
        if (event.filename && !/\/game\/(assets\/|start\.js)/.test(event.filename) || !event.filename && /^Script error/.test(event.message || '')) {
            if (step.others.length < 6) step.others.push(String(event.message).slice(0, 120))
            return
        }
        var file = String(event.filename || '').split('/').pop().split('?')[0]
        keep((/^(Uncaught )?$/.test(event.message || '') ? 'Uncaught ' + (event.error && (event.error.name + ' ' + event.error.message) || 'error') : event.message) + (file ? ' [' + file.slice(0, 24) + ':' + event.lineno + ':' + event.colno + ']' : ''))
        // The big program could not be read, or stopped before it began
        if ((step.name === 'program' || step.name === 'texts') && /\/game\/assets\//.test(event.filename || '')) step.failed = true
    }, true)
    window.addEventListener('unhandledrejection', function (event) {
        keep(event.reason && event.reason.message || event.reason)
    })

    // Some phones block the storage of the browser. Then the game remembers things only while it is open
    function memory() {
        var kept = {}
        return {
            getItem: function (key) { return Object.prototype.hasOwnProperty.call(kept, key) ? kept[key] : null },
            setItem: function (key, value) { kept[key] = String(value) },
            removeItem: function (key) { delete kept[key] },
            clear: function () { kept = {} },
            key: function (i) { return Object.keys(kept)[i] || null },
            get length() { return Object.keys(kept).length }
        }
    }
    ;['localStorage', 'sessionStorage'].forEach(function (name) {
        try {
            window[name].setItem('tararbari-test', '1')
            window[name].removeItem('tararbari-test')
        } catch (error) {
            try { Object.defineProperty(window, name, { value: memory(), configurable: true }) } catch (again) { keep(name + ' is blocked') }
        }
    })

    // No game controllers in this browser, or not allowed: then there are simply none
    var pads = navigator.getGamepads
    try { Object.defineProperty(navigator, 'getGamepads', { configurable: true, value: function () { try { return pads ? pads.call(navigator) || [] : [] } catch (error) { return [] } } }) } catch (error) {}

    // Small things that phones from about 2020 do not have yet
    function add(where, name, value) {
        if (!where[name]) Object.defineProperty(where, name, { value: value, writable: true, configurable: true })
    }
    var typed = Object.getPrototypeOf(Int8Array.prototype)
    function at(i) { i = Math.trunc(i) || 0; return this[i < 0 ? this.length + i : i] }
    add(Array.prototype, 'at', at); add(String.prototype, 'at', at); add(typed, 'at', at)
    function lastIndex(test, self) { for (var i = this.length - 1; i >= 0; i--) if (test.call(self, this[i], i, this)) return i; return -1 }
    add(Array.prototype, 'findLastIndex', lastIndex)
    add(Array.prototype, 'findLast', function (test, self) { var i = lastIndex.call(this, test, self); return i < 0 ? undefined : this[i] })
    add(Object, 'hasOwn', function (thing, key) { return Object.prototype.hasOwnProperty.call(thing, key) })
    add(String.prototype, 'replaceAll', function (from, to) {
        return from instanceof RegExp ? this.replace(from, to) : this.split(from).join(typeof to === 'function' ? to(from) : to)
    })

    // Only used to tidy up memory: without them everything stays until the page closes
    if (!window.WeakRef) window.WeakRef = function (thing) { this.deref = function () { return thing } }
    if (!window.FinalizationRegistry) window.FinalizationRegistry = function () { this.register = this.unregister = function () {} }
    function replaceChildren() {
        while (this.lastChild) this.removeChild(this.lastChild)
        this.append.apply(this, arguments)
    }
    add(Element.prototype, 'replaceChildren', replaceChildren)
    add(DocumentFragment.prototype, 'replaceChildren', replaceChildren)
    // Boxes with round corners, for the texts on the boards
    function roundRect(x, y, w, h, radii) {
        var r = [].concat(radii === undefined ? 0 : radii).map(Number), most = Math.min(Math.abs(w), Math.abs(h)) / 2
        r = (r.length === 1 ? [r[0], r[0], r[0], r[0]] : r.length === 2 ? [r[0], r[1], r[0], r[1]] : r.length === 3 ? [r[0], r[1], r[2], r[1]] : r)
            .map(function (one) { return Math.max(0, Math.min(one || 0, most)) })
        this.moveTo(x + r[0], y)
        this.arcTo(x + w, y, x + w, y + h, r[1])
        this.arcTo(x + w, y + h, x, y + h, r[2])
        this.arcTo(x, y + h, x, y, r[3])
        this.arcTo(x, y, x + w, y, r[0])
        this.closePath()
    }
    add(CanvasRenderingContext2D.prototype, 'roundRect', roundRect)
    if (window.Path2D) add(Path2D.prototype, 'roundRect', roundRect)

    // The letters come when they come: nothing waits for them. As a sheet for printing they do not hold up other files.
    // No answer after a moment: stop asking, and try again when the game runs
    function letters(patience) {
        var link = document.createElement('link'), over = false
        function stop() {
            if (over) return
            over = true
            link.remove()
        }
        link.rel = 'stylesheet'
        link.media = 'print'
        link.href = 'https://fonts.googleapis.com/css2?family=Amatic+SC:wght@700&family=Nunito:wght@400;700;900&display=swap'
        link.onload = function () { over = true; link.media = 'all'; window.tararbariFonts = true }
        link.onerror = stop
        setTimeout(stop, patience)
        document.head.appendChild(link)
    }
    letters(3000)
    var again = setInterval(function () {
        if (step.name !== 'ready') return
        clearInterval(again)
        if (!window.tararbariFonts) letters(30000)
    }, 2000)
})()
