import {
    empty, is_empty, top, pop, push, display_stack, Stack
} from '../lib/stack';


/**
 * Stores the history of visited webpages in a browser for forwards and
 * backwards navigation.
 * TODO: fill in description
 */


export type ForwardHistory = Stack<string>;

export type BackwardsHistory = Stack<string>;

export type BrowserHistory = [BackwardsHistory, ForwardHistory]; 

/**
 * Creates a fresh browser history.
 * @returns Creates an empty browser history.
 */
export function new_browser_history(): BrowserHistory {
    return [empty(), empty()];
}

/**
 * The currently open page in a browser history.
 * @param history A browser history
 * @returns The URL of the currently open website in history.
 */
export function current_page(history: BrowserHistory): string {
    return is_empty(history[0])
                ? "No history"
                : top(history[0]); 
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
export function visit_page(history: BrowserHistory, page: string): BrowserHistory {
    history[0] = push(page, history[0]);
    history[1] = empty();
    return history;
}

/**
 * Update a browser history when navigating one page back.
 * @param history browser history so far
 * @returns An updated browser history with the current page being the one
 *    visited immediately before the current page in 'history', or the input
 *    'history' unchanged if there is no page to go back to.
 */
export function go_back(history: BrowserHistory): BrowserHistory {
    const ForwardHistory = push(current_page(history), history[1]);
    if (is_empty(history[0])) {
        return history; 
    } 
    else if (is_empty(pop(history[0]))) {
        history[1] = ForwardHistory;
        history[0] = empty();
        return history; 
    } else {
        history[1] = ForwardHistory;
        history[0] = pop(history[0]); 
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
export function go_forward(history: BrowserHistory): BrowserHistory {
    if (is_empty(history[1])) {
        return history; 
    } else {
        const backwardshistory = push(top(history[1]), history[0]);
        history[0] = backwardshistory;
        history[1] = pop(history[1]);
        return history; 
    }
}