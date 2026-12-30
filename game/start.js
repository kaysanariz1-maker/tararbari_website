// The first thing that runs, before the big program. Written so that old phone browsers can read it too.
// It tells the website in front of the game where the start is and what went wrong, also when the program can not start at all.
(function () {
    var step = window.tararbariStep = { name: 'program', part: 0.02, problems: [], failed: false }
    function keep(text) {
        if (step.problems.length < 6) step.problems.push(String(text).slice(0, 160))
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
        keep(event.message || 'error')
        // The big program could not even be read
        if (step.name === 'program') step.failed = true
    }, true)
    window.addEventListener('unhandledrejection', function (event) {
        keep(event.reason && event.reason.message || event.reason)
    })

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
