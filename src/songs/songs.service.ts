import { Injectable } from '@nestjs/common';

@Injectable()
export class SongsService {

    //local storage for songs
    private readonly songs: any[] = [];

    create(song: any){
        this.songs.push(song);
        return this.songs;
    }

    findAll(){
        return this.songs;
    }
}
