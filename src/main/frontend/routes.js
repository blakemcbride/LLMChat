/* global Router */

'use strict';

/**
 * LLMChat route table.  See kiss/Router.js for the route-definition format.
 * Routes are registered at load; index.js calls Router.start() once components are ready.
 * <br><br>
 * There is no login: the application opens directly on the Memory Chat screen, and so does any other URL.
 */
(function () {
    Router.add('/', { page: 'screens/MemoryChat/MemoryChat', auth: false });
    Router.setDefault('/');
})();
