create database voting;

\c voting;

INSERT INTO candidate (name) VALUES
                                 ('Alice'),
                                 ('Bob'),
                                 ('Charlie');
INSERT INTO voter (name) VALUES
                             ('Voter1'),
                             ('Voter2'),
                             ('Voter3'),
                             ('Voter4'),
                             ('Voter5'),
                             ('Voter6');
INSERT INTO vote (candidate_id, voter_id, vote_type) VALUES
                                                         (1, 1, 'VALID'),
                                                         (1, 2, 'VALID'),
                                                         (2, 3, 'VALID'),
                                                         (2, 4, 'BLANK'),
                                                         (NULL, 5, 'BLANK'),
                                                         (3, 6, 'NULL');

select count(vote.id)  as total_votes from vote;

select vote.vote_type, count(vote.id) as votes_type from vote group by vote.vote_type order by vote_type asc;

select  c.name as candidate_name,
        count(v.id) as valid_vote from candidate c left join vote v on v.candidate_id = c.id and v.vote_type = 'VALID'
group by c.name order by valid_vote desc;



