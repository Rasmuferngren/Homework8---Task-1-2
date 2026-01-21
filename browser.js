"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.new_browser_history = new_browser_history;
exports.current_page = current_page;
exports.visit_page = visit_page;
exports.go_back = go_back;
exports.go_forward = go_forward;
var stack_1 = require("../lib/stack");
/**
 * Creates a fresh browser history.
 * @returns Creates an empty browser history.
 */
function new_browser_history() {
    return [(0, stack_1.empty)(), (0, stack_1.empty)()];
}
/**
 * The currently open page in a browser history.
 * @param history A browser history
 * @returns The URL of the currently open website in history.
 */
function current_page(history) {
    return (0, stack_1.is_empty)(history[0])
        ? "No history"
        : (0, stack_1.top)(history[0]);
}
/**
 * Update a browser history when visiting the new page.
 * This clears the forward history of pages visited.
 * @precondition page is not empty
 * @param history browser history so far
 * @param page the URL of the next page to visit
 * @return An updated browser history with 'page' as the current page and
 *     no forward pages stored.
 */
function visit_page(history, page) {
    history[0] = (0, stack_1.push)(page, history[0]);
    history[1] = (0, stack_1.empty)();
    return history;
}
/**
 * Update a browser history when navigating one page back.
 * @param history browser history so far
 * @returns An updated browser history with the current page being the one
 *    visited immediately before the current page in 'history', or the input
 *    'history' unchanged if there is no page to go back to.
 */
function go_back(history) {
    var ForwardHistory = (0, stack_1.push)(current_page(history), history[1]);
    if ((0, stack_1.is_empty)(history[0])) {
        return history;
    }
    else if ((0, stack_1.is_empty)((0, stack_1.pop)(history[0]))) {
        history[1] = ForwardHistory;
        history[0] = (0, stack_1.empty)();
        return history;
    }
    else {
        history[1] = ForwardHistory;
        history[0] = (0, stack_1.pop)(history[0]);
        return history;
    }
}
/**
 * Update a browser history when navigating one page forward.
 * @param history browser history so far
 * @return An updated browser history with the current page the one that was
 *     last navigated back from, or the input 'history' unchanged if there is no
 *     page to go forward to.
 */
function go_forward(history) {
    if ((0, stack_1.is_empty)(history[1])) {
        return history;
    }
    else {
        var backwardshistory = (0, stack_1.push)((0, stack_1.top)(history[1]), history[0]);
        history[0] = backwardshistory;
        history[1] = (0, stack_1.pop)(history[1]);
        return history;
    }
}
