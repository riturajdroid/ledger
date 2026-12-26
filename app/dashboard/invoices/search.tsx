"use client"; // Marks this as a Client Component so it can use React hooks and browser events (like onChange)

import { usePathname, useRouter, useSearchParams } from "next/navigation"; // Imports Next.js hooks to read and update the current URL
import { useDebouncedCallback } from "use-debounce"; // Imports a helper hook that delays running a function until the user stops typing

export default function Search() { // Declares and exports the Search component as the default export
  const searchParams = useSearchParams(); // Reads the current URL query parameters (e.g., ?query=paid&page=2)
  const pathname = usePathname(); // Gets the current URL path without query parameters (e.g., /invoices)
  const { replace } = useRouter(); // Gets the `replace` method to update the URL without adding a new entry to browser history

  const handleSearch = useDebouncedCallback((term: string) => { // Wraps the search logic so it only runs 300ms after the user stops typing
    const params = new URLSearchParams(searchParams); // Creates a mutable copy of the current URL query parameters
    params.delete("page"); // Removes the "page" parameter so a new search always resets to page 1
    if (term) params.set("query", term); // If the input isn't empty, sets ?query=<term> in the URL
    else params.delete("query"); // If the input is empty, removes the "query" parameter from the URL
    replace(`${pathname}?${params}`); // Updates the browser URL with the new path and query string (e.g., /invoices?query=paid)
  }, 300); // Sets the debounce delay to 300 milliseconds

  return ( // Returns the JSX UI for the component
    <input // Renders a text input element
      placeholder="Search name or status" // Shows hint text inside the input when it is empty
      defaultValue={searchParams.get("query") ?? ""} // Pre-fills the input with the current "query" URL param on load (or "" if missing)
      onChange={(e) => handleSearch(e.target.value)} // Calls the debounced handleSearch function with the input's text on every keystroke
    /> // Closes the input element
  ); // Ends the return statement
} // Closes the Search component function
