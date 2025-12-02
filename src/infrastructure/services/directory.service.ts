import { join, normalize, sep } from 'path';

/**
 * Directory service.
 */
export class DirectoryService {
    /**
     * Get application base directory.
     */
    public get directory() {
        return process.cwd();
    }
    /**
     * Resolve one or more subpaths from the application root.
     *
     * @param path
     */
    public resolve(path: string) {
        return join(this.directory, ...normalize(path).split(sep));
    }

    /**
     * Get the path of the directory in which this application is located.
     *
     * @param path
     */
    public path(path?: string) {
        return path ? this.resolve(path) : this.directory;
    }
}
